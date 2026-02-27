import { type ReactNode } from 'react'
import { Header } from './header'
import { Footer } from './footer'
import { Outlet } from 'react-router-dom'

interface LayoutProps{
    children?:ReactNode
}
export const Layout = ({children}:LayoutProps) => {
  return (
    <div>
        <Header/>
        <main>
            {children? children: <Outlet/>}
        </main>
        <Footer/>

    </div>
  )
}
