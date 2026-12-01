const isFiniteNumber = (value) => typeof value === "number" && Number.isFinite(value);

export function readSubjectsFromStorage(storage, defaults) {
  try {
    const raw = storage.getItem("campusAI_subjects");
    if (raw === null) return defaults;

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return defaults;

    return parsed
      .filter((subject) =>
        subject &&
        typeof subject === "object" &&
        typeof subject.name === "string" &&
        subject.name.trim() &&
        typeof subject.code === "string" &&
        subject.code.trim()
      )
      .map((subject, index) => ({
        id: subject.id ?? index,
        icon: typeof subject.icon === "string" && subject.icon ? subject.icon : "📚",
        name: subject.name.trim(),
        code: subject.code.trim().toUpperCase(),
        description: typeof subject.description === "string" ? subject.description : "",
        progress: isFiniteNumber(subject.progress)
          ? Math.min(100, Math.max(0, subject.progress))
          : 0,
        resources: isFiniteNumber(subject.resources)
          ? Math.max(0, Math.floor(subject.resources))
          : 0,
      }));
  } catch {
    return defaults;
  }
}
