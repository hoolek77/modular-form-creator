import { createBrowserRouter, Navigate } from 'react-router-dom'
import { RootLayout } from '../components/layout/RootLayout'
import { ResourceLayout } from '../components/layout/ResourceLayout'
import { RouteErrorBoundary } from '../components/feedback/RouteErrorBoundary'
import { ResourcesListPage } from './ResourcesListPage'
import { ResourceOverviewPage } from './ResourceOverviewPage'
import { ResourceDetailsPage } from './ResourceDetailsPage'
import { ResourceBasicInfoPage } from './ResourceBasicInfoPage'
import { ResourceProjectDetailsPage } from './ResourceProjectDetailsPage'
import { NotFoundPage } from './NotFoundPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: <Navigate to="/resources" replace /> },
      { path: 'resources', element: <ResourcesListPage /> },
      {
        path: 'resources/:resourceId',
        element: <ResourceLayout />,
        children: [
          { index: true, element: <ResourceOverviewPage /> },
          { path: 'details', element: <ResourceDetailsPage /> },
          { path: 'basic-info', element: <ResourceBasicInfoPage /> },
          { path: 'project-details', element: <ResourceProjectDetailsPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
