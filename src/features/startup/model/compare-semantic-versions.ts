interface SemanticVersion {
  core: [number, number, number];
  preRelease: string[];
}

function parseSemanticVersion(version: string): SemanticVersion {
  const normalized = version.trim().replace(/^v/, "").split("+", 1)[0];
  const [coreValue, preReleaseValue = ""] = normalized.split("-", 2);
  const coreParts = coreValue.split(".").map(Number);

  if (
    coreParts.length !== 3 ||
    coreParts.some((part) => !Number.isSafeInteger(part) || part < 0)
  ) {
    throw new Error(`Invalid semantic version: ${version}`);
  }

  return {
    core: coreParts as [number, number, number],
    preRelease: preReleaseValue ? preReleaseValue.split(".") : [],
  };
}

function compareIdentifier(left: string, right: string) {
  const leftIsNumber = /^\d+$/.test(left);
  const rightIsNumber = /^\d+$/.test(right);

  if (leftIsNumber && rightIsNumber) {
    return Number(left) - Number(right);
  }
  if (leftIsNumber) return -1;
  if (rightIsNumber) return 1;
  return left.localeCompare(right);
}

export function compareSemanticVersions(left: string, right: string) {
  const leftVersion = parseSemanticVersion(left);
  const rightVersion = parseSemanticVersion(right);

  for (let index = 0; index < 3; index += 1) {
    const difference =
      leftVersion.core[index] - rightVersion.core[index];
    if (difference !== 0) return Math.sign(difference);
  }

  const leftPreRelease = leftVersion.preRelease;
  const rightPreRelease = rightVersion.preRelease;

  if (leftPreRelease.length === 0 && rightPreRelease.length === 0) return 0;
  if (leftPreRelease.length === 0) return 1;
  if (rightPreRelease.length === 0) return -1;

  const length = Math.max(leftPreRelease.length, rightPreRelease.length);
  for (let index = 0; index < length; index += 1) {
    if (leftPreRelease[index] === undefined) return -1;
    if (rightPreRelease[index] === undefined) return 1;

    const difference = compareIdentifier(
      leftPreRelease[index],
      rightPreRelease[index],
    );
    if (difference !== 0) return Math.sign(difference);
  }

  return 0;
}
