import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { Project } from '../data/db'

type storeTypes = {
    modal: boolean
    hamburgerMenu: boolean
    projectSelected: Project["id"]
    openModal: (id: Project["id"]) => void
    closeModal: () => void
    setHamburgerMenu: () => void
}

export const useAPPStore = create<storeTypes>() (
    devtools(
        persist(
            (set) => ({
                modal: false,
                hamburgerMenu: false,
                projectSelected: 0,
                openModal: (id) => set (
                    {
                        modal: true,
                        projectSelected: id
                    }
                ),
                closeModal: () => set (
                    {
                        modal: false,
                        projectSelected: 0
                    }
                ),
                setHamburgerMenu: () => set((state) => ({hamburgerMenu: !state.hamburgerMenu}))
            }),
            {
                name: "store-storage",
            },
        ))
)