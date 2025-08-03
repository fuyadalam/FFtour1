"use client"

import { useAuth } from "@/components/auth-provider"
import { BottomNav } from "@/components/bottom-nav"
import { ImageSlider } from "@/components/image-slider"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Gift, Bell, Users, CreditCard, Gamepad2, Star, Zap, Target, Award, Crown } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function HomePage() {
  const { user } = useAuth()
  const router = useRouter()
  const [tournaments, setTournaments] = useState([])

  useEffect(() => {
    if (!user) {
      router.push("/auth/login")
    } else {
      // Load tournaments
      const savedTournaments = JSON.parse(localStorage.getItem("tournaments") || "[]")
      setTournaments(savedTournaments.slice(0, 2)) // Show only 2 featured tournaments
    }
  }, [user, router])

  if (!user) {
    return null
  }

  const quickActions = [
    {
      title: "Join Tournament",
      description: "Compete and win prizes",
      icon: Trophy,
      href: "/tournaments",
      color: "from-purple-500 to-blue-500",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      title: "Create Squad",
      description: "Team up with friends",
      icon: Users,
      href: "/squads/create",
      color: "from-green-500 to-blue-500",
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Deposit Money",
      description: "Add funds to wallet",
      icon: CreditCard,
      href: "/deposit",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      title: "Practice Mode",
      description: "Improve your skills",
      icon: Gamepad2,
      href: "/practice",
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-50",
      iconColor: "text-indigo-600",
    },
    {
      title: "Leaderboard",
      description: "Check your ranking",
      icon: Star,
      href: "/leaderboard",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-50",
      iconColor: "text-yellow-600",
    },
    {
      title: "Achievements",
      description: "View your rewards",
      icon: Award,
      href: "/achievements",
      color: "from-pink-500 to-purple-500",
      bgColor: "bg-pink-50",
      iconColor: "text-pink-600",
    },
  ]

  const bonusOffers = [
    {
      title: "Welcome Bonus",
      description: "Get 50 BDT bonus on first deposit of 200 BDT",
      condition: "New users only",
      icon: Gift,
      color: "border-green-200 bg-green-50",
    },
    {
      title: "Referral Bonus",
      description: "Earn 25 BDT for each friend you refer",
      condition: "No limit",
      icon: Users,
      color: "border-blue-200 bg-blue-50",
    },
    {
      title: "Daily Login",
      description: "Get daily rewards for consecutive logins",
      condition: "Login daily",
      icon: Zap,
      color: "border-purple-200 bg-purple-50",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 pb-20 scroll-smooth">
      {/* Header */}
      <div className="guardian-gradient text-white p-6 rounded-b-3xl shadow-xl">
        <div className="flex justify-between items-center">
          <div className="animate-fade-in">
            <h1 className="text-2xl font-bold">Welcome, {user.gameName}! 🎮</h1>
            <p className="text-purple-100 mt-1">UID: {user.uid}</p>
          </div>
          <div className="text-right animate-bounce-in">
            <p className="text-sm text-purple-100">Balance</p>
            <p className="text-3xl font-bold">{user.balance} BDT</p>
            <Badge className="mt-1 bg-white/20 text-white border-white/30">
              <Crown className="h-3 w-3 mr-1" />
              Player
            </Badge>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Notice */}
        <Card className="border-l-4 border-l-green-500 guardian-card animate-fade-in">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-full">
                <Bell className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-green-800">🔥 New tournaments available!</p>
                <p className="text-sm text-green-600">Join now and win amazing prizes. Limited slots!</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Image Slider */}
        <div className="animate-fade-in">
          <ImageSlider />
        </div>

        {/* Quick Actions Grid */}
        <div className="animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
            <Target className="h-6 w-6 text-purple-600" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <Link key={index} href={action.href}>
                  <Card className="guardian-card hover:scale-105 transition-all duration-300 cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <div className={`${action.bgColor} p-3 rounded-full w-fit mx-auto mb-3`}>
                        <Icon className={`h-6 w-6 ${action.iconColor}`} />
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-1">{action.title}</h3>
                      <p className="text-xs text-gray-600">{action.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Featured Tournaments */}
        <div className="animate-fade-in">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-800">
              <Trophy className="h-6 w-6 text-yellow-600" />
              Featured Tournaments
            </h2>
            <Link href="/tournaments">
              <Button variant="outline" size="sm" className="guardian-button text-sm bg-transparent">
                View All
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {tournaments.length === 0 ? (
              <Card className="guardian-card">
                <CardContent className="p-8 text-center">
                  <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">No Tournaments Available</h3>
                  <p className="text-gray-500">Check back later for new tournaments!</p>
                </CardContent>
              </Card>
            ) : (
              tournaments.map((tournament: any) => (
                <Card key={tournament.id} className="guardian-card">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-bold text-lg">{tournament.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            {tournament.type}
                          </Badge>
                          {tournament.isFree && <Badge className="bg-green-100 text-green-800 text-xs">FREE</Badge>}
                        </div>
                        <p className="text-gray-600 mb-3">{tournament.description}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <CreditCard className="h-4 w-4" />
                            Entry: {tournament.isFree ? "Free" : `${tournament.entryFee} BDT`}
                          </span>
                          <span className="flex items-center gap-1">
                            <Trophy className="h-4 w-4" />
                            Prize: {tournament.isFree ? "Practice" : `${tournament.firstPrize} BDT`}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {tournament.joinedPlayers}/{tournament.totalSlots}
                          </span>
                        </div>
                      </div>
                      <Link href={`/tournaments/${tournament.id}`}>
                        <Button className="guardian-button">Join Now</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Bonus Offers */}
        <div className="animate-fade-in">
          <h2 className="text-2xl font-bold flex items-center gap-2 mb-6 text-gray-800">
            <Gift className="h-6 w-6 text-green-600" />
            Bonus Offers
          </h2>

          <div className="grid gap-4">
            {bonusOffers.map((offer, index) => {
              const Icon = offer.icon
              return (
                <Card key={index} className={`guardian-card ${offer.color}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="bg-white p-3 rounded-full shadow-md">
                        <Icon className="h-6 w-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 mb-1">{offer.title}</h3>
                        <p className="text-gray-600 mb-2">{offer.description}</p>
                        <Badge variant="outline" className="text-xs">
                          {offer.condition}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Quick Deposit/Tournament Actions */}
        <div className="grid grid-cols-2 gap-4 animate-fade-in">
          <Link href="/deposit">
            <Button className="w-full guardian-button-orange h-14">
              <CreditCard className="h-5 w-5 mr-2" />
              <div className="text-left">
                <div className="font-semibold">Deposit</div>
                <div className="text-xs opacity-90">Add funds</div>
              </div>
            </Button>
          </Link>
          <Link href="/tournaments">
            <Button className="w-full guardian-button-green h-14">
              <Trophy className="h-5 w-5 mr-2" />
              <div className="text-left">
                <div className="font-semibold">Tournaments</div>
                <div className="text-xs opacity-90">Join & Win</div>
              </div>
            </Button>
          </Link>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
