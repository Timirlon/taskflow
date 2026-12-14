import { Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage, ProfileMenu } from '../../features/auth'
import { DashboardContainer } from '../../features/dashboard'
import { ProjectDetails, ProjectsPage, useProjectsQuery } from '../../features/projects'
import { TasksContainer } from '../../features/tasks'
import { AppLayout } from '../../shared/layouts/AppLayout'
import { EmptyState } from '../../shared/components/Feedback'
import { useAppSelector } from '../store/hooks'

function ProtectedShell() {
  const profile = useAppSelector((state) => state.auth.profile)
  return profile ? <AppLayout profile={<ProfileMenu />} /> : <Navigate to="/login" replace />
}

function TasksRoute() {
  const projects = useProjectsQuery()
  return <TasksContainer projects={projects.data ?? []} projectsLoading={projects.isLoading}
    projectsError={projects.error} retryProjects={projects.refetch} />
}

export function AppRouter() {
  return <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route element={<ProtectedShell />}>
      <Route index element={<DashboardContainer />} />
      <Route path="projects" element={<ProjectsPage />} />
      <Route path="projects/:id" element={<ProjectDetails />} />
      <Route path="tasks" element={<TasksRoute />} />
      <Route path="*" element={<EmptyState title="Page not found" detail="Choose a page from the navigation menu." />} />
    </Route>
  </Routes>
}
