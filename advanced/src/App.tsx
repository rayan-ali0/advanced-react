import './App.css'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes/router'
import { Layout } from './layout/layout'

function App() {

  return (
   <RouterProvider  router={router}/>
  //  <Layout>
  //   sksk
  //  </Layout>
  )
}

export default App
