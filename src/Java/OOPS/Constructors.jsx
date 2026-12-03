"use client";

import { useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
} from "../../components/ui/dialog";
import { useNavigate } from 'react-router-dom';
import confetti from "canvas-confetti";
import { useJavaPoints } from "../JavaPointsContext";
import { GameTopBar, LockedChallengeView } from "../GameHeader";
// Available items for drag and drop
const availableItems = {
  constructorParts: [
    { id: "public", name: "public", type: "keyword", description: "Access modifier" },
    { id: "Fruit", name: "Fruit", type: "className", description: "Class name" },
    { id: "parameters", name: "(String name, String color, double price)", type: "parameters", description: "Constructor parameters" },
    { id: "body", name: "{ System.out.println(\"A fruit has been created!\"); }", type: "body", description: "Default constructor body" },
    { id: "paramBody", name: "{ this.name = name; this.color = color; this.price = price; }", type: "body", description: "Parameterized constructor body" }
  ]
};

const correctDefaultConstructor = ["public", "Fruit", "body"];
const correctParamConstructor = ["public", "Fruit", "parameters", "paramBody"];

export function ConstructorsGame() {
  const [defaultConstructor, setDefaultConstructor] = useState([]);
  const [paramConstructor, setParamConstructor] = useState([]);
  const [showPreview, setShowPreview] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const { points, addPoints, getGameStatus, markGameAsCompleted } = useJavaPoints();
  const gameStatus = getGameStatus("constructors");
  const [submitted, setSubmitted] = useState(false);
  const [showRoute, setShowRoute] = useState(false);
  const navigate = useNavigate();

  if (!gameStatus.isUnlocked) {
    return (
      <LockedChallengeView
        title="Constructors"
        requiredPoints={140}
        currentPoints={points}
        tip="Tip: Complete Encapsulation to reach 140 points and unlock Constructors."
      />
    );
  }

  const handleDrop = (item, type) => {
    if (submitted) return; // Prevent drops after submission
    
    if (type === "default") {
      const next = [...defaultConstructor, item];
      setDefaultConstructor(next);
      checkCompletion(next, paramConstructor);
    } else {
      const next = [...paramConstructor, item];
      setParamConstructor(next);
      checkCompletion(defaultConstructor, next);
    }
  };

  const checkCompletion = (nextDefault = defaultConstructor, nextParam = paramConstructor) => {
    const isDefaultCorrect = nextDefault.length === correctDefaultConstructor.length &&
      nextDefault.every((item, index) => item.id === correctDefaultConstructor[index]);
    const isParamCorrect = nextParam.length === correctParamConstructor.length &&
      nextParam.every((item, index) => item.id === correctParamConstructor[index]);

    if (isDefaultCorrect || isParamCorrect) {
      setShowPreview(true);
    }
  };

  const calculatePoints = () => {
    let totalPoints = 0;
    
    // Check default constructor - all parts must be in correct order
    const isDefaultCorrect = defaultConstructor.length === correctDefaultConstructor.length &&
      defaultConstructor.every((item, index) => 
        item.id === correctDefaultConstructor[index]);
    
    // Check parameterized constructor - all parts must be in correct order
    const isParamCorrect = paramConstructor.length === correctParamConstructor.length &&
      paramConstructor.every((item, index) => 
        item.id === correctParamConstructor[index]);

    // Award points
    if (isDefaultCorrect) {
      totalPoints += 50; // 50 points for correct default constructor
    } else if (defaultConstructor.length > 0) {
      // Partial points for attempting default constructor
      const correctParts = defaultConstructor.filter((item, index) => 
        correctDefaultConstructor[index] === item.id).length;
      totalPoints += Math.floor((correctParts / correctDefaultConstructor.length) * 25);
    }

    if (isParamCorrect) {
      totalPoints += 50; // 50 points for correct parameterized constructor
    } else if (paramConstructor.length > 0) {
      // Partial points for attempting parameterized constructor
      const correctParts = paramConstructor.filter((item, index) => 
        correctParamConstructor[index] === item.id).length;
      totalPoints += Math.floor((correctParts / correctParamConstructor.length) * 25);
    }

    // Bonus points for completing both correctly
    if (isDefaultCorrect && isParamCorrect) {
      totalPoints += 25; // 25 bonus points
    }

    return totalPoints;
  };

  const handleSubmit = () => {
    const earnedPoints = calculatePoints();
    if (earnedPoints > 0) {
      addPoints(10, "constructors");
      markGameAsCompleted("constructors");
    }
    setShowDialog(true);
    setSubmitted(true);

    // Trigger confetti effect
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleReset = () => {
    setDefaultConstructor([]);
    setParamConstructor([]);
    setShowPreview(false);
    setSubmitted(false);
    setShowDialog(false);
  };

  const handleNextClick = async () => {
    await addPoints(10, "constructors");
    markGameAsCompleted("constructors");
    navigate('/Java/Collections/ArrayGame');
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="w-full max-w-5xl mx-auto p-6">
        <Card className="border-2 border-primary shadow-md">
          <CardHeader>
            <CardTitle className="text-white">Build Your Constructors</CardTitle>
            <p className="text-sm text-white">
              Drag and drop the elements to build default and parameterized constructors
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Example Code */}
            <div className="bg-black bg-opacity-30 p-4 rounded-md">
              <h3 className="font-semibold mb-2 text-white">Example:</h3>
              <pre className="text-sm text-white">
{`
public Fruit() {
    System.out.println("A fruit has been created!");
}


public Fruit(String name, String color, double price) {
    this.name = name;
    this.color = color;
    this.price = price;
}`}
              </pre>
            </div>

            <div className="grid grid-cols-3 gap-6 bg-black bg-opacity-30 p-4 rounded-md">
              {/* Available Items */}
              <div className="space-y-4">
                <h3 className="font-semibold text-sm text-white">Available Elements</h3>
                <div className="space-y-2">
                  {availableItems.constructorParts.map((item) => (
                    <div
                      key={item.id}
                      className="p-2 rounded-md bg-black bg-opacity-20 cursor-move hover:bg-black border-purple-500 border-2 hover:bg-opacity-30"
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData("text/plain", JSON.stringify(item));
                      }}
                    >
                      <Badge className="text-white bg-transparent border-none">{item.name}</Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Drop Zones */}
              <div className="col-span-2 grid grid-cols-2 gap-4">
                {/* Default Constructor Zone */}
                <div
                  className="p-4 border-2 border-dashed border-gray-300 rounded-md"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const item = JSON.parse(e.dataTransfer.getData("text/plain"));
                    handleDrop(item, "default");
                  }}
                >
                    <h3 className="font-semibold mb-2 text-white">Default Constructor</h3>
                  <div className="space-y-2">
                    {defaultConstructor.map((item, index) => (
                      <div key={index} className="p-2 bg-indigo-500/20 border border-indigo-400/30 rounded-md">
                        <Badge variant="outline" className="text-white border-white/20">{item.name}</Badge>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Parameterized Constructor Zone */}
                <div
                  className="p-4 border-2 border-dashed border-gray-300 rounded-md"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const item = JSON.parse(e.dataTransfer.getData("text/plain"));
                    handleDrop(item, "param");
                  }}
                >
                  <h3 className="font-semibold mb-2 text-white">Parameterized Constructor</h3>
                  <div className="space-y-2">
                    {paramConstructor.map((item, index) => (
                      <div key={index} className="p-2 bg-emerald-500/20 border border-emerald-400/30 rounded-md">
                        <Badge variant="outline" className="text-white border-white/20">{item.name}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Success Message */}
            {showPreview && !submitted && (
              <div className="bg-green-50 p-4 rounded-md">
                <p className="text-black">Great job! You've correctly built a constructor! Click submit to see your score.</p>
              </div>
            )}

            {/* Submit and Reset Buttons */}
            <div className="flex justify-end gap-4">
              <Button
                variant="outline"
                onClick={handleReset}
                disabled={!defaultConstructor.length && !paramConstructor.length}
                className="border-2 border-primary/20 hover:bg-gray-100 bg-white text-black"
              >
                Reset
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={submitted || (!defaultConstructor.length && !paramConstructor.length)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Submit
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Next Topic Card */}
        <Card 
          className="mt-6 border-2 border-primary/20 cursor-pointer transition-all duration-300 hover:scale-105"
          onMouseEnter={() => setShowRoute(true)}
          onMouseLeave={() => setShowRoute(false)}
          onClick={handleNextClick}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">Next Topic: Lists &amp; Arrays</h3>
                <p className="text-white">Learn about Java Collections with ArrayLists</p>
              </div>
              <div className="flex items-center gap-2">
                {showRoute && (
                  <span className="text-sm text-white">/Java/Collections/ArrayGame</span>
                )}
                <ArrowRight className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Points Dialog */}
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
          <DialogContent className="bg-[#1a1a1a]/95 backdrop-blur-sm border border-white/20 text-white">
            <div className="text-center py-4">
              <div className="text-center mt-4 text-emerald-400 font-bold animate-bounce text-xl">
                Awesome job! +10 points!
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DndProvider>
  );
}

export default function Constructors() {
  const { points } = useJavaPoints();
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white pt-20 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        <GameTopBar title="Constructors in Java" points={points} badgeText="OOPS" />
        <p className="text-base text-purple-200 mb-6">
          Learn about Default and Parameterized Constructors in Java. Drag and drop elements to build your constructors.
        </p>
        <ConstructorsGame />
      </div>
    </div>
  );
}