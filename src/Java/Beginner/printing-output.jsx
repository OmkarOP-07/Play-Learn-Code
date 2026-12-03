"use client"

import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "../../components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/ui/card"
import { Input } from "../../components/ui/input"
import { TabsComponents } from "../../components/ui/tabs"
import { Badge } from "../../components/ui/badge"
import { Sparkles, Play, Award, ChevronRight, Rocket, ArrowLeft } from "lucide-react"
import confetti from "canvas-confetti"
import { useJavaPoints } from "../JavaPointsContext";
import { useAuth } from "../../context/AuthContext";

export default function JavaLearningGame() {
  const navigate = useNavigate();
  const [name, setName] = useState("")
  const [output, setOutput] = useState("")
  const [showOutput, setShowOutput] = useState(false)
  const [celebration, setCelebration] = useState(false)
  const { points, addPoints, isLoading, markGameAsCompleted } = useJavaPoints();
  const { currentUser } = useAuth();
  
  // Check if user is logged in
  useEffect(() => {
    if (!isLoading && !currentUser) {
      // Only redirect if we're sure the user isn't logged in
      navigate('/login');
    }
  }, [currentUser, isLoading, navigate]);
  
  const runCode = () => {
    if (!currentUser) {
      setOutput("Please log in to earn points!");
      return;
    }
    
    if (!name.trim()) {
      setOutput("Oops! You forgot to type your name!")
      return
    }

    setShowOutput(true)
    setOutput(`Hello ${name}!`)

    if (!celebration) {
      setCelebration(true)
      addPoints(10, 'printing-output')
      markGameAsCompleted('printing-output')

      // Trigger confetti effect
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      })
    }
  }

  const resetGame = () => {
    setName("")
    setOutput("")
    setShowOutput(false)
    // Don't reset celebration to prevent re-awarding points
  }

  const goToNextLevel = () => {
    navigate('/java/beginner/basic-syntax');
  }

  useEffect(() => {
    // Clean up confetti on unmount
    return () => {
      confetti.reset()
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white overflow-hidden relative">
      <div className="mx-auto p-4 pt-24 text-white">
      <Card className="shadow-2xl bg-white/10 backdrop-blur-md border border-white/15 text-white w-full max-w-4xl mx-auto">
      <div className="flex flex-wrap justify-between items-center gap-3 p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <Link to="/Java" className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 transition-colors">
            <ArrowLeft className="h-4 w-4 text-white" />
          </Link>
          <Rocket className="h-6 w-6 text-purple-300" />
          <h1 className="text-2xl font-bold text-white">Java Adventure</h1>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-amber-300 border-amber-400/40 bg-amber-500/10 flex items-center gap-1">
            <Sparkles className="h-4 w-4" />
            <span>{points} Points</span>
          </Badge>
          <Badge variant="outline" className="text-purple-200 border-purple-400/40 bg-purple-500/15 flex items-center gap-1">
            <Award className="h-4 w-4" />
            <span>Level 1</span>
          </Badge>
        </div>
      </div>

        <CardHeader className="bg-primary/10">
          <CardTitle className="text-xl">Mission: Print Your Name!</CardTitle>
          <CardDescription>
            Let's learn how Java says hello to the world! Type your name and see what happens.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <TabsComponents.Root defaultValue="code" className="w-full">
            <TabsComponents.List className="grid w-full grid-cols-2">
              <TabsComponents.Trigger value="code">Your Code</TabsComponents.Trigger>
              <TabsComponents.Trigger value="explanation">How It Works</TabsComponents.Trigger>
            </TabsComponents.List>
            <TabsComponents.Content value="code" className="space-y-4">
              <div className="bg-black text-green-400 p-4 rounded-md font-mono text-sm overflow-x-auto">
                <div>public class Main {"{"}</div>
                <div className="ml-4">public static void main(String[] args) {"{"}</div>
                <div className="ml-8 flex items-center gap-2">
                  <span>System.out.println("Hello </span>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-32 h-6 px-1 py-0 bg-black border-green-400 text-green-400 inline-block"
                    placeholder="your name"
                  />
                  <span>");</span>
                </div>
                <div className="ml-4">{"}"}</div>
                <div>{"}"}</div>
              </div>

              <div className="flex justify-end">
                <Button onClick={runCode} className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold" size="sm">
                  <Play className="h-4 w-4" />
                  Run Code
                </Button>
              </div>

              {showOutput && (
                <div className="mt-4">
                  <h3 className="text-sm font-medium mb-2 text-purple-200">Output:</h3>
                  <div className="bg-slate-950/80 border border-white/15 p-3.5 rounded-xl font-mono text-emerald-300">
                    {output}
                    {celebration && (
                      <div className="text-center mt-3 text-emerald-400 font-sans font-bold">
                        Awesome job! +10 points!
                      </div>
                    )}
                  </div>
                </div>
              )}
            </TabsComponents.Content>

            <TabsComponents.Content value="explanation">
              <div className="space-y-4 p-2 text-slate-900">
                <div className="bg-blue-50 p-3 rounded-md">
                  <h3 className="font-bold text-blue-700">public class Main {"{"}</h3>
                  <p>
                    In Java, we put our code inside a <span className="font-bold">class</span>. Think of a class like a
                    container for our code!
                  </p>
                </div>

                <div className="bg-purple-50 p-3 rounded-md">
                  <h3 className="font-bold text-purple-700">public static void main(String[] args) {"{"}</h3>
                  <p>
                    This is a special method called <span className="font-bold">main</span>. It's where Java starts
                    running your program - like the starting line in a race!
                  </p>
                </div>

                <div className="bg-green-50 p-3 rounded-md">
                  <h3 className="font-bold text-green-700">System.out.println("Hello your name");</h3>
                  <p>
                    This line tells Java to print something to the screen. It's like telling Java to speak out loud!
                  </p>
                </div>

                <div className="bg-yellow-50 p-3 rounded-md">
                  <h3 className="font-bold text-yellow-700">{"}"}</h3>
                  <p>The curly braces {"{ }"} show where blocks of code begin and end. Like bookends for your code!</p>
                </div>
              </div>
            </TabsComponents.Content>
          </TabsComponents.Root>
        </CardContent>
        <CardFooter className="bg-primary/5 flex justify-between">
          <Button variant="outline" onClick={resetGame} className="bg-black text-white">
            Try Again
          </Button>

          {celebration && (
            <Button onClick={() => {
              goToNextLevel();
            }} className="flex items-center gap-2 bg-black text-white  ">
              Complete Level <ChevronRight className="h-4 w-4" />
            </Button>
         )}
        </CardFooter>
      </Card>
    </div>
    </div>
  )
}

