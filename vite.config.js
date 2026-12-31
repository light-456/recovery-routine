import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const REQUIRED = ['VITE_FIREBASE_API_KEY', 'VITE_FIREBASE_AUTH_DOMAIN', 'VITE_FIREBASE_PROJECT_ID', 'VITE_FIREBASE_APP_ID']

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // 환경변수를 빠뜨린 채 배포되어 빈 화면이 나오는 일을 막으려고, 없으면 여기서 멈춘다
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const missing = REQUIRED.filter((name) => !env[name])
  if (missing.length) throw new Error(`환경변수가 없습니다: ${missing.join(', ')} (.env.example 참고)`)

  return { plugins: [react()] }
})
