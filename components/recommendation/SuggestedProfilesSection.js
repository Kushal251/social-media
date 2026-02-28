import { SmallProfileCard } from "../profile/SmallProfileCard"



export const SuggestedProfilesSection = ({
  users,
}) => {
  if (!users?.length) return null

  return (
    <div className="space-y-2 mb-6 mx-auto max-w-4xl px-4 bg-black/20 rounded-xl py-4">
      <h2 className="text-sm font-semibold text-gray-300">
        You might to know
      </h2>
 
      <div className="flex gap-3 overflow-x-auto overflow-y-hidden py-2">
        {users.map((user) => (
          <SmallProfileCard
            key={user.id}
            id={user.id}
            username={user.username}
            image={user.image}
            name={user.name}
          />
        ))}
      </div>
    </div>
  )
}