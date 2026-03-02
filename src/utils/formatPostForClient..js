function formatPostForClient(post, viewerId) {
  const isOwner = viewerId === post.userId

  if (post.userHide) {
    return {
      ...post,
      userId: undefined,
      user: {
        name: post.anonName,
        username: post.anonUsername,
        image: post.anonImage,
      },
      isOwner,
    }
  }

  return {
    ...post,
    isOwner,
  }
}
export default formatPostForClient