export function normalizeUsers(users) {
  const normalizeName = (name) =>
    name
      .trim()
      .replace(/\s+/g, ' ')
      .toLowerCase()
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  return users
    .map((user) => ({
      fullName: `${normalizeName(user.firstName)} ${normalizeName(user.lastName)}`,
      email: user.email.trim().toLowerCase(),
    }))
    .filter((user) => user.email !== '');
}
