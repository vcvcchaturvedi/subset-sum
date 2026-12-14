let resultFinal = [];

function subsetSumIterative(input, target, nodeLimit = 10000000000) {
  resultFinal = [];
  const A = [...input].sort((a, b) => a - b);

  if (
    !A.every(Number.isSafeInteger) ||
    !Number.isSafeInteger(target) ||
    A.some((x) => x <= 0) ||
    target < 0
  ) {
    throw new Error("Use positive safe integers and a nonnegative target.");
  }

  if (!Number.isSafeInteger(nodeLimit) || nodeLimit < 1) {
    throw new Error("nodeLimit must be a positive safe integer.");
  }

  const total = A.reduce((sum, value) => sum + value, 0);
  if (!Number.isSafeInteger(total)) {
    throw new Error("Total exceeds JavaScript's safe integer range.");
  }
  if (target > total) {
    return { found: false, status: "impossible", subset: [], nodesVisited: 0 };
  }
  if (target === 0) {
    return { found: true, status: "found", subset: [], nodesVisited: 0 };
  }

  const complementMode = total - target < target;
  const goal = complementMode ? total - target : target;

  const pairs = [A];
  for (let i = 0; i < A.length; i++) {
    const row = [A[i]];
    for (let j = 1; j <= i; j++) row.push(0);
    for (let j = i + 1; j < A.length; j++) {
      row.push(A[i] + A[j]);
    }
    pairs.push(row);
  }

  let nodesVisited = 0;
  const startI = pairs.length - 2;
  const startJ = pairs[0].length - 1;
  const stack = [{ i: startI, j: startJ, sum: 0, chosen: [] }];
  const visited = new Set();

  function finishWithIndices(indices) {
    let subset;
    if (complementMode) {
      const selected = new Set(indices);
      subset = A.filter((_, index) => !selected.has(index));
    } else {
      subset = indices.map((index) => A[index]);
    }
    resultFinal = subset;
    console.log("found subset: ", subset);
    return { found: true, status: "found", subset, nodesVisited };
  }

  while (stack.length > 0) {
    if (nodesVisited >= nodeLimit) {
      return { found: false, status: "limit", subset: [], nodesVisited };
    }

    const state = stack.pop();
    nodesVisited++;

    if (
      state.i < 0 ||
      state.i >= pairs.length ||
      state.j < 0 ||
      state.j >= pairs[state.i].length
    ) {
      continue;
    }

    const value = pairs[state.i][state.j];
    if (value === 0) continue;

    const stateKey = `${state.i}:${state.j}:${state.sum}:${state.chosen.join(",")}`;
    if (visited.has(stateKey)) continue;
    visited.add(stateKey);

    const nextSum = state.sum + value;

    if (nextSum === goal) {
      const indices = [...state.chosen];
      if (state.i === 0) {
        indices.push(state.j);
      } else {
        indices.push(state.i - 1, state.j);
      }
      return finishWithIndices(indices);
    }

    if (nextSum < goal) {
      const remaining = goal - nextSum;
      const remainingIndex = A.indexOf(remaining);
      if (remainingIndex >= 0) {
        const indices = [...state.chosen];
        if (state.i === 0) {
          indices.push(state.j);
        } else {
          indices.push(state.i - 1, state.j);
        }
        indices.push(remainingIndex);
        return finishWithIndices(indices);
      }

      const newI = state.i - 2 >= 0 ? state.i - 2 : 0;
      const newJ = state.j - 2 >= 0 ? state.j - 2 : 0;
      stack.push({
        i: newI,
        j: newJ,
        sum: nextSum,
        chosen: [
          ...state.chosen,
          ...(state.i === 0 ? [state.j] : [state.i - 1, state.j]),
        ],
      });
    } else {
      const tempI = state.i - 1 >= 0 ? state.i - 1 : state.i;
      let tempJ = state.j;
      if (tempI === state.i) {
        if (tempJ > 0) tempJ--;
      }
      stack.push({
        i: tempI,
        j: tempJ,
        sum: state.sum,
        chosen: state.chosen,
      });
    }
  }

  const leftSize = Math.ceil(A.length / 2);
  const left = A.slice(0, leftSize);
  const right = A.slice(leftSize);

  const enumerateHalf = (values, offset) => {
    const entries = new Map([[0, []]]);
    for (let i = 0; i < values.length; i++) {
      if (nodesVisited >= nodeLimit) break;
      const currentEntries = [...entries.entries()];
      for (const [sum, indices] of currentEntries) {
        if (nodesVisited >= nodeLimit) break;
        nodesVisited++;
        const nextSum = sum + values[i];
        if (nextSum <= goal && !entries.has(nextSum)) {
          entries.set(nextSum, [...indices, offset + i]);
        }
      }
    }
    return entries;
  };

  const leftEntries = enumerateHalf(left, 0);
  if (nodesVisited >= nodeLimit && !leftEntries.has(goal)) {
    return { found: false, status: "limit", subset: [], nodesVisited };
  }
  const rightEntries = enumerateHalf(right, leftSize);

  for (const [leftSum, leftIndices] of leftEntries) {
    if (nodesVisited >= nodeLimit) {
      return { found: false, status: "limit", subset: [], nodesVisited };
    }
    nodesVisited++;
    const rightIndices = rightEntries.get(goal - leftSum);
    if (rightIndices) {
      return finishWithIndices([...leftIndices, ...rightIndices]);
    }
  }

  return { found: false, status: "not-found", subset: [], nodesVisited };
}

const S = [
  140737488355457, 140737488355585, 140737488355841, 140737488356353,
  140737488357377, 140737488359425, 140737488363521, 140737488371713,
  140737488388097, 140737488420865, 140737488486401, 140737488617473,
  140737488879617, 140737489403905, 140737490452481, 140737492549633,
  140737496743937, 140737505132545, 140737521909761, 140737555464193,
  140737622573057, 140737756790785, 140738025226241, 140738562097153,
  140739635838977, 140741783322625, 140746078289921, 140754668224513,
  140771848093697, 140806207832065, 140874927308801, 141012366262273,
  141287244169217, 141836999983105, 142936511610881, 145135534866433,
  149533581377537, 158329674399745, 175921860444161, 211106232532993,
];
const T = 2885118511284180; //non feasible target

const startTime = new Date();
console.log("Start time:", startTime.toLocaleString());

subsetSumIterative(S, T);
require("fs").writeFileSync(
  "resultFinal.json",
  JSON.stringify(resultFinal, null, 2),
);
console.log("Done! Result written to resultFinal.json");

const endTime = new Date();
console.log("End time:", endTime.toLocaleString());
