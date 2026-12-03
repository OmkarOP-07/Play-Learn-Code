export const MAX_JAVA_POINTS = 170;

const PATH_TO_GAME_ID = {
  "/java/beginner/printing-output": "printing-output",
  "/java/beginner/basic-syntax": "basic-syntax",
  "/java/variables/variables": "variables",
  "/java/variables/data-types": "data-types",
  "/java/variables/type-casting": "type-casting",
  "/java/conditionals/if-else": "if-else",
  "/java/conditionals/switch": "switch",
  "/java/loops/for-loop": "for-loop",
  "/java/loops/while-loop": "while-loop",
  "/java/exception/exception": "exception",
  "/java/arrays/array": "array",
  "/java/oops/classesandobjects": "ClassesAndObjects",
  "/java/oops/inheritance": "inheritance",
  "/java/oops/encapsulation": "encapsulation",
  "/java/oops/constructors": "constructors",
  "/java/oops/multilevelinheritance": "multilevelinheritance",
  "/java/oops/hybridinheritancegame": "hybridinheritancegame",
  "/java/oops/hierarchicalinheritancegame": "hierarchicalinheritancegame",
  "/java/collections/arraygame": "ArrayGame",
  "/java/collections/hashmapgame": "HashMapGame",
};

const GAME_ID_ALIASES = {
  constructors: "constructors",
  Constructors: "constructors",
  inheritance: "inheritance",
  Inheritance: "inheritance",
  classesandobjects: "ClassesAndObjects",
  ClassesAndObjects: "ClassesAndObjects",
  arraygame: "ArrayGame",
  ArrayGame: "ArrayGame",
  hashmapgame: "HashMapGame",
  HashMapGame: "HashMapGame",
};

export function inferGameIdFromPath(pathname) {
  if (!pathname || typeof pathname !== "string") return null;
  const normalized = pathname.replace(/\/+$/, "").toLowerCase();
  return PATH_TO_GAME_ID[normalized] || null;
}

export function resolveGameId(explicitGameId, pathname) {
  if (explicitGameId && typeof explicitGameId === "string") {
    return GAME_ID_ALIASES[explicitGameId] || GAME_ID_ALIASES[explicitGameId.toLowerCase()] || explicitGameId;
  }
  return inferGameIdFromPath(pathname);
}

export function arrayToMap(ids) {
  const map = {};
  if (!Array.isArray(ids)) return map;
  for (const id of ids) {
    if (typeof id === "string" && id) {
      map[resolveGameId(id, null)] = true;
    }
  }
  return map;
}

export function mapToArray(map) {
  if (!map || typeof map !== "object") return [];
  return Object.keys(map).filter((k) => map[k] === true);
}

export function getUserStorageKey(user) {
  if (!user) return null;
  return user._id || user.uid || user.email || null;
}
