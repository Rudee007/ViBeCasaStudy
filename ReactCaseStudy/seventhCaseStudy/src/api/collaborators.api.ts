export async function fetchCollaborators() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!res.ok) throw new Error('Failed to fetch collaborators');

  return res.json();
}
