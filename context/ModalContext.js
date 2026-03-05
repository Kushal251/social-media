"use client"

import { createContext, useContext, useEffect, useState } from "react"
import LoginModal from "@/app/login/loginModel"
import ConfirmModal from "@/components/modals/ConfirmModal"
import PostModal from "@/components/modals/postModel"

const ModalContext = createContext(null)

export const ModalProvider = ({ children }) => {
  const [modal, setModal] = useState(null)
  const [loginOpen, setLoginOpen] = useState(false)

  const openLogin = () => {
    setModal({ type: "LOGIN" })
    setLoginOpen(true)
  }
 

  const openConfirm = ({ title, message, onConfirm }) =>
    setModal({
      type: "CONFIRM",
      title,
      message,
      onConfirm,
    })
  const openCreate = ({mode = "create", postData = null, setposts = null}) =>
    setModal({
      type: "CREATE",
      mode,
      postData,
      setposts
    })
  const closeModal = () => {
    setModal(null)
    if (loginOpen) setLoginOpen(false)

  }
  useEffect(() => {
    if (modal) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [modal])

  return (
    <ModalContext.Provider value={{ openLogin, openConfirm, openCreate, closeModal }}>
      {children}

      {modal?.type === "LOGIN" && (
        <LoginModal isOpen={loginOpen} onClose={closeModal} />
      )}

      {modal?.type === "CONFIRM" && (
        <ConfirmModal
          title={modal.title}
          message={modal.message}
          onConfirm={() => {
            modal.onConfirm()
            closeModal()
          }}
          onCancel={closeModal}
        />
      )}
      {modal?.type === "CREATE" && (
        <PostModal
          mode={modal.mode}
          post={modal.postData}
          setPosts={modal.setposts}
          onClose={closeModal}
        />
      )}
    </ModalContext.Provider>
  )
}

export const useModal = () => {
  const context = useContext(ModalContext)
  if (!context) throw new Error("useModal must be used inside ModalProvider")
  return context
}