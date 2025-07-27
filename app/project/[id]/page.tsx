"use client"

import type React from "react"
import { Provider } from "react-redux"
import { store } from "@/src/store"
import ProjectPage from "@/src/components/ProjectPage"

interface ProjectPageProps {
  params: {
    id: string
  }
}

const Project: React.FC<ProjectPageProps> = ({ params }) => {
  const projectId = Number.parseInt(params.id)

  return (
    <Provider store={store}>
      <ProjectPage projectId={projectId} />
    </Provider>
  )
}

export default Project
