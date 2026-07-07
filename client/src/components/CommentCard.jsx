import React from 'react'

const CommentCard = () => {
  return (
   <div className="flex gap-3 mb-6">
  <img
    src={comment.owner.avatar.url}
    className="w-10 h-10 rounded-full object-cover"
  />

  <div className="flex-1">
    <h3 className="font-semibold text-sm">
      @{comment.owner.username}
    </h3>

    <p className="text-gray-800 mt-1">
      {comment.content}
    </p>

    <div className="flex gap-5 mt-2 text-sm text-gray-500">
      <button>👍 {comment.likesCount}</button>

      <button>Edit</button>

      <button className="text-red-500">
        Delete
      </button>
    </div>
  </div>
</div>
  )
}

export default CommentCard