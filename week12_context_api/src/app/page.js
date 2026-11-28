import ThemeToggle from '@/components/ThemeToggle'
import UserComponent from '@/components/UserComponent'
import { ThemeProvider } from '@/contexts/ThemeContext'

export default function Home() {
  return (
    <ThemeProvider>
      <div>
        <h1>Home Page</h1>
        <ThemeToggle />
        <UserComponent />
      </div>
    </ThemeProvider>
  );
}