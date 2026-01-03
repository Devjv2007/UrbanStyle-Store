"use client"

import { useState } from "react"
import { Search, ShoppingCart, User, Menu, X, LogOut } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CartSheet } from "@/components/cart-sheet"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const { itemCount } = useCart()

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <h1 className="font-serif text-2xl md:text-3xl font-semibold tracking-tight hover:text-primary transition-colors cursor-pointer">
                UrbanStyle Store
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/produtos?categoria=feminino"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Feminino
            </Link>
            <Link
              href="/produtos?categoria=masculino"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Masculino
            </Link>
            <Link href="/produtos?novidades=true" className="text-sm font-medium hover:text-primary transition-colors">
              Novidades
            </Link>
            <Link href="/produtos?promocao=true" className="text-sm font-medium hover:text-primary transition-colors">
              Promoções
            </Link>
            <a href="#contato" className="text-sm font-medium hover:text-primary transition-colors">
              Contato
            </a>
          </nav>

          {/* Search and Icons */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Search Bar - Desktop Only */}
            <div className="hidden lg:flex items-center gap-2 max-w-xs">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Buscar produtos..." className="pl-9 w-full" />
              </div>
            </div>

            {/* Icons */}
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="h-5 w-5" />
              <span className="sr-only">Buscar</span>
            </Button>

            <CartSheet>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
                <span className="sr-only">Carrinho</span>
              </Button>
            </CartSheet>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="hidden md:flex">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Conta</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/conta" className="cursor-pointer">
                      Minha Conta
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/conta/pedidos" className="cursor-pointer">
                      Meus Pedidos
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="ghost" size="icon" className="hidden md:flex" asChild>
                <Link href="/login">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Entrar</span>
                </Link>
              </Button>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <Link
                href="/produtos?categoria=feminino"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Feminino
              </Link>
              <Link
                href="/produtos?categoria=masculino"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Masculino
              </Link>
              <Link
                href="/produtos?novidades=true"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Novidades
              </Link>
              <Link href="/produtos?promocao=true" className="text-sm font-medium hover:text-primary transition-colors">
                Promoções
              </Link>
              <a href="#contato" className="text-sm font-medium hover:text-primary transition-colors">
                Contato
              </a>
              {user ? (
                <>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm font-medium mb-2">{user.name}</p>
                    <div className="flex flex-col gap-2">
                      <Button variant="outline" size="sm" asChild className="justify-start bg-transparent">
                        <Link href="/conta">Minha Conta</Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={logout}
                        className="justify-start text-destructive bg-transparent"
                      >
                        Sair
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="pt-4 border-t border-border">
                  <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                    <Link href="/login">Entrar</Link>
                  </Button>
                </div>
              )}
              <div className="pt-4 border-t border-border">
                <Input type="search" placeholder="Buscar produtos..." className="w-full" />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
