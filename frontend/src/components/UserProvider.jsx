import HomeView from '../views/HomeView.vue'
import { UserProvider } from '../views/UserContext'

const App = () => {
  return (
    <UserProvider>
      <HomeView />
    </UserProvider>
  )
}

export default App
