"use client"

import { createContext, useContext, useEffect, useState } from "react"
import LoginModal from "@/app/login/loginModel"
import ConfirmModal from "@/components/modals/ConfirmModal"

const ModalContext = createContext(null)

export const ModalProvider = ({ children }) => {
  const [modal, setModal] = useState(null)
   const [loginOpen, setLoginOpen] = useState(false)
   const [confirmOpen, setConfirmOpen] = useState(false)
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

  const closeModal = () => {
    setModal(null)
    setConfirmOpen(false)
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
    <ModalContext.Provider value={{ openLogin, openConfirm, closeModal }}>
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
    </ModalContext.Provider>
  )
}

export const useModal = () => {
  const context = useContext(ModalContext)
  if (!context) throw new Error("useModal must be used inside ModalProvider")
  return context
}