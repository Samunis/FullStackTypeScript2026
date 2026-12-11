import { BrowserRouter, Routes, Route } from 'react-router';
import { Layout } from '../components/Layout';
import { ProtectedRoute } from './ProtectedRoute';
import { AdminRoute } from './AdminRoute';
import { LoginPage } from '../features/auth/LoginPage';
import { RegisterPage } from '../features/auth/RegisterPage';
import { PostsPage } from '../features/posts/PostsPage';
import { CreatePostPage } from '../features/posts/CreatePostPage';
import { PostDetailPage } from '../features/posts/PostDetailPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<PostsPage />} />
            <Route path="/posts/:id" element={<PostDetailPage />} />
            <Route path="/posts/new" element={<CreatePostPage />} />
            <Route path="/profile" element={<div>coming soon</div>} />
          </Route>

          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<div>coming soon</div>} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}