import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchCollaborators } from '../api/collaborators.api'
import { useCollaboratorStore } from '../store/collaboratorStore'

export default function CollaboratorsList() {
  const collaborators = useCollaboratorStore((s) => s.collaborators)
  const setCollaborators = useCollaboratorStore((s) => s.setCollaborators)

  const { data, isLoading, error } = useQuery({
    queryKey: ['collaborators'],
    queryFn: fetchCollaborators,
  })

  useEffect(() => {
    if (data) {
      setCollaborators(data)
    }
  }, [data, setCollaborators])

  if (isLoading) return <p>Loading collaborators...</p>
  if (error) return <p>Error loading collaborators</p>

  return (
    <ul>
      {collaborators.map((user) => (
        <li key={user.id}>
          <strong>{user.name}</strong> — {user.email}
        </li>
      ))}
    </ul>
  )
}
