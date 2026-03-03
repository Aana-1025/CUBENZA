// ===============================
// Cube Logical State Model
// ===============================

// Standard Kociemba order:
// U (0–8)
// R (9–17)
// F (18–26)
// D (27–35)
// L (36–44)
// B (45–53)

export const SOLVED_STATE =
  "UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB";

// ===============================
// Public Move Dispatcher
// ===============================

export function applyMove(state, move) {
  switch (move) {
    case "R":
      return applyR(state);

    case "R'":
      return applyR(applyR(applyR(state)));

    case "U":
      return applyU(state);

    case "U'":
      return applyU(applyU(applyU(state)));

    default:
      return state;
  }
}

// ===============================
// Helpers
// ===============================

function rotateFaceClockwise(stateArray, indices) {
  const temp = [...stateArray];

  stateArray[indices[0]] = temp[indices[6]];
  stateArray[indices[1]] = temp[indices[3]];
  stateArray[indices[2]] = temp[indices[0]];
  stateArray[indices[3]] = temp[indices[7]];
  stateArray[indices[5]] = temp[indices[1]];
  stateArray[indices[6]] = temp[indices[8]];
  stateArray[indices[7]] = temp[indices[5]];
  stateArray[indices[8]] = temp[indices[2]];
}

// ===============================
// R Move
// ===============================

function applyR(state) {
  const s = state.split("");

  // Rotate R face
  rotateFaceClockwise(s, [9,10,11,12,13,14,15,16,17]);

  // Save top right column
  const temp = [s[2], s[5], s[8]];

  // U -> F
  s[2] = s[20];
  s[5] = s[23];
  s[8] = s[26];

  // F -> D
  s[20] = s[29];
  s[23] = s[32];
  s[26] = s[35];

  // D -> B (reversed)
  s[29] = s[51];
  s[32] = s[48];
  s[35] = s[45];

  // B -> U (reversed)
  s[51] = temp[0];
  s[48] = temp[1];
  s[45] = temp[2];

  return s.join("");
}

// ===============================
// U Move
// ===============================

function applyU(state) {
  const s = state.split("");

  // Rotate U face
  rotateFaceClockwise(s, [0,1,2,3,4,5,6,7,8]);

  // Save front top row
  const temp = [s[18], s[19], s[20]];

  // F -> R
  s[18] = s[9];
  s[19] = s[10];
  s[20] = s[11];

  // R -> B
  s[9] = s[45];
  s[10] = s[46];
  s[11] = s[47];

  // B -> L
  s[45] = s[36];
  s[46] = s[37];
  s[47] = s[38];

  // L -> F
  s[36] = temp[0];
  s[37] = temp[1];
  s[38] = temp[2];

  return s.join("");
}