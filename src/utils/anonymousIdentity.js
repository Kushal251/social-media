const adjectives = [
  "Silent",
  "Hidden",
  "Ghost",
  "Shadow",
  "Unknown",
  "Masked",
  "Dark",
  "Lost",
]

const nouns = [
  "Watcher",
  "Soul",
  "Mind",
  "Phantom",
  "Whisper",
  "Echo",
  "Stranger",
  "Wanderer",
]

export function generateAnonymousIdentity() {
  const randomAdj =
    adjectives[Math.floor(Math.random() * adjectives.length)]

  const randomNoun =
    nouns[Math.floor(Math.random() * nouns.length)]

  const randomNumber = Math.floor(Math.random() * 999)

  const name = `${randomAdj} ${randomNoun}`
  const username = `${randomAdj}${randomNoun}${randomNumber}`

  // Random avatar from DiceBear
  const avatar = `https://robohash.org/${username}?set=set4`

  return {
    
    name,
    username,
    image: avatar,
  }
}
