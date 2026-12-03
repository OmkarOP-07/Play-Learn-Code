import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Play, ChevronRight, Award, XCircle, Undo2 } from "lucide-react";
import confetti from "canvas-confetti";
import { useJavaPoints } from "../JavaPointsContext";
import { GameTopBar, LockedChallengeView } from "../GameHeader";

export default function ControlStructures() {
  const navigate = useNavigate();
  const [level, setLevel] = useState(1);
  const { points, addPoints, getGameStatus, markGameAsCompleted } = useJavaPoints();
  const gameStatus = getGameStatus("if-else");
  const [selectedCard, setSelectedCard] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [currentLight, setCurrentLight] = useState("red");
  const [gameStarted, setGameStarted] = useState(false);
  const [draggedCard, setDraggedCard] = useState(null);
  const [isResetting, setIsResetting] = useState(false);
  const [placedCards, setPlacedCards] = useState({
    ifCondition: null,
    ifAction: null,
    elseIfCondition: null,
    elseIfAction: null,
    elseCondition: null,
    elseAction: null
  });
  const [placedCardsHistory, setPlacedCardsHistory] = useState([]);
  const [availableCards, setAvailableCards] = useState([
    { id: "red", text: "light = red", type: "condition" },
    { id: "yellow", text: "light = yellow", type: "condition" },
    { id: "green", text: "light = green", type: "condition" },
    { id: "go", text: "Go!", type: "action" },
    { id: "stop", text: "Stop!", type: "action" },
    { id: "slow", text: "Go slow!", type: "action" }
  ]);
  const [availableCardsHistory, setAvailableCardsHistory] = useState([]);

  const levels = useMemo(() => {
    return [
      {
        light: "red",
        solution: {
          ifCondition: { text: "light = red" },
          ifAction: { text: "Stop!" },
          elseIfCondition: { text: "light = yellow" },
          elseIfAction: { text: "Go slow!" },
          elseCondition: { text: "light = green" },
          elseAction: { text: "Go!" }
        }
      },
      // Add more levels as needed
    ];
  }, []);

  useEffect(() => {
    if (levels && levels.length > 0 && level <= levels.length) {
      setCurrentLight(levels[level - 1].light);
      setPlacedCards({
        ifCondition: null,
        ifAction: null,
        elseIfCondition: null,
        elseIfAction: null,
        elseCondition: null,
        elseAction: null
      });
      setGameStarted(false);
      setShowError(false);
      // Reset available cards
      setAvailableCards([
        { id: "red", text: "light = red", type: "condition" },
        { id: "yellow", text: "light = yellow", type: "condition" },
        { id: "green", text: "light = green", type: "condition" },
        { id: "go", text: "Go!", type: "action" },
        { id: "stop", text: "Stop!", type: "action" },
        { id: "slow", text: "Go slow!", type: "action" }
      ]);
    }
  }, [level, levels]);

  console.log("Levels:", levels);
  console.log("Current Level:", level);

  const startGame = () => {
    setGameStarted(true);
  };

  const handleDragStart = (card) => {
    setDraggedCard(card);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (slot) => {
    const activeCard = draggedCard || selectedCard;
    if (!activeCard) return;

    // Check if the card matches the slot type
    const isConditionSlot = slot.includes('Condition');
    const isActionSlot = slot.includes('Action');

    if (
      (isConditionSlot && activeCard.type === 'condition') ||
      (isActionSlot && activeCard.type === 'action')
    ) {
      // Save current state to history before making changes
      setPlacedCardsHistory(prev => [...prev, placedCards]);
      setAvailableCardsHistory(prev => [...prev, availableCards]);

      setPlacedCards(prev => ({
        ...prev,
        [slot]: activeCard
      }));
      // Remove the used card from available cards
      setAvailableCards(prev => prev.filter(card => card.id !== activeCard.id));
      setSelectedCard(null);
    }
    setDraggedCard(null);
  };

  const handleUndo = () => {
    if (placedCardsHistory.length > 0) {
      // Restore the last state
      setPlacedCards(placedCardsHistory[placedCardsHistory.length - 1]);
      setAvailableCards(availableCardsHistory[availableCardsHistory.length - 1]);
      
      // Remove the last state from history
      setPlacedCardsHistory(prev => prev.slice(0, -1));
      setAvailableCardsHistory(prev => prev.slice(0, -1));
    }
  };

  const resetGame = () => {
    setPlacedCards({
      ifCondition: null,
      ifAction: null,
      elseIfCondition: null,
      elseIfAction: null,
      elseCondition: null,
      elseAction: null
    });
    setAvailableCards([
      { id: "red", text: "light = red", type: "condition" },
      { id: "yellow", text: "light = yellow", type: "condition" },
      { id: "green", text: "light = green", type: "condition" },
      { id: "go", text: "Go!", type: "action" },
      { id: "stop", text: "Stop!", type: "action" },
      { id: "slow", text: "Go slow!", type: "action" }
    ]);
    setPlacedCardsHistory([]);
    setAvailableCardsHistory([]);
    setShowError(false);
  };

  const checkSolution = () => {
    const { ifCondition, ifAction, elseIfCondition, elseIfAction, elseCondition, elseAction } = placedCards;

    if (
      ifCondition?.text === levels[level - 1].solution.ifCondition.text &&
      ifAction?.text === levels[level - 1].solution.ifAction.text &&
      elseIfCondition?.text === levels[level - 1].solution.elseIfCondition.text &&
      elseIfAction?.text === levels[level - 1].solution.elseIfAction.text &&
      elseCondition?.text === levels[level - 1].solution.elseCondition.text &&
      elseAction?.text === levels[level - 1].solution.elseAction.text
    ) {
      setShowSuccess(true);
      setShowError(false);
      if (level === levels.length) {
        addPoints(10, "if-else");
        markGameAsCompleted("if-else");
      }
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } else {
      setShowError(true);
      setShowSuccess(false);
      // Show error for 2 seconds before resetting
      setIsResetting(true);
      setTimeout(() => {
        resetGame();
        setIsResetting(false);
      }, 2000);
    }
  };

  const nextLevel = async () => {
    if (level < levels.length) {
      setLevel(level + 1);
      setShowSuccess(false);
    } else {
      await addPoints(10, "if-else");
      markGameAsCompleted("if-else");
      navigate('/Java/Conditionals/switch');
    }
  };

  if (!gameStatus.isUnlocked) {
    return (
      <LockedChallengeView
        title="If-Else Statements"
        requiredPoints={50}
        currentPoints={points}
        tip="Tip: Complete Type Casting to reach 50 points and unlock If-Else Statements."
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-violet-950 text-white overflow-hidden relative pt-20 pb-12">
    <div className="w-full max-w-5xl mx-auto px-4 text-white ">
      <GameTopBar
        title="Traffic Light Control"
        points={points}
        badgeText={`Level ${level}/${levels.length}`}
        icon={<Award className="h-6 w-6 text-purple-300" />}
      />

      <Card className="border-4 border-primary shadow-lg">
        <CardHeader className="bg-primary/10">
          <CardTitle className="text-xl">{"if-else Game "}</CardTitle>
          <CardDescription>
            {'Solve the puzzle by matching the correct condition and action to the traffic light.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-12 gap-6">
            {/* Left Side - Traffic Lights */}
            <div className="col-span-12 md:col-span-3 flex flex-col items-center">
              <h2 className="text-lg font-semibold mb-4">Traffic Lights</h2>
              <div className="flex flex-col items-center gap-4 bg-gray-100 p-6 rounded-lg text-black">
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-16 h-16 rounded-full ${
                    currentLight === "red" ? "bg-red-500" : "bg-gray-300"
                  } shadow-lg`} />
                  <p className="text-sm font-medium">Red Light</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-16 h-16 rounded-full ${
                    currentLight === "yellow" ? "bg-yellow-500" : "bg-gray-300"
                  } shadow-lg`} />
                  <p className="text-sm font-medium text-center">Yellow Light</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-16 h-16 rounded-full ${
                    currentLight === "green" ? "bg-green-500" : "bg-gray-300"
                  } shadow-lg`} />
                  <p className="text-sm font-medium text-center">Green Light</p>
                </div>
              </div>
            </div>

            {/* Middle - Code Editor */}
            <div className="col-span-12 md:col-span-5 flex flex-col">
              <h2 className="text-lg font-semibold mb-4">Your Code</h2>
              <div className="bg-black text-green-400 p-4 rounded-md font-mono text-sm space-y-2 flex-grow overflow-x-auto">
                <div>public class TrafficControl {"{"}</div>
                <div className="ml-4">public static void main(String[] args) {"{"}</div>
                <div className="ml-8">String light = "{currentLight}";</div>
                <div className="ml-8 flex flex-wrap items-center gap-2">
                  <span>if (</span>
                  <div
                    onClick={() => handleDrop('ifCondition')}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop('ifCondition')}
                    className="min-w-[11rem] h-7 border-2 border-dashed border-green-400 rounded px-2 flex items-center cursor-pointer"
                  >
                    {placedCards.ifCondition ? placedCards.ifCondition.text : "Drop condition"}
                  </div>
                  <span>) {"{"}</span>
                </div>
                <div className="ml-12 flex flex-wrap items-center gap-2">
                  <span>System.out.println(</span>
                  <div
                    onClick={() => handleDrop('ifAction')}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop('ifAction')}
                    className="min-w-[10rem] h-7 border-2 border-dashed border-green-400 rounded px-2 flex items-center cursor-pointer"
                  >
                    {placedCards.ifAction ? placedCards.ifAction.text : "Drop action"}
                  </div>
                  <span>);</span>
                </div>
                <div className="ml-8">{"}"} else if (</div>
                <div className="ml-12 flex flex-wrap items-center gap-2">
                  <div
                    onClick={() => handleDrop('elseIfCondition')}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop('elseIfCondition')}
                    className="min-w-[11rem] h-7 border-2 border-dashed border-green-400 rounded px-2 flex items-center cursor-pointer"
                  >
                    {placedCards.elseIfCondition ? placedCards.elseIfCondition.text : "Drop condition"}
                  </div>
                  <span>) {"{"}</span>
                </div>
                <div className="ml-16 flex flex-wrap items-center gap-2">
                  <span>System.out.println(</span>
                  <div
                    onClick={() => handleDrop('elseIfAction')}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop('elseIfAction')}
                    className="min-w-[10rem] h-7 border-2 border-dashed border-green-400 rounded px-2 flex items-center cursor-pointer"
                  >
                    {placedCards.elseIfAction ? placedCards.elseIfAction.text : "Drop action"}
                  </div>
                  <span>);</span>
                </div>
                <div className="ml-12">{"}"} else if (</div>
                <div className="ml-12 flex flex-wrap items-center gap-2">
                  <div
                    onClick={() => handleDrop('elseCondition')}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop('elseCondition')}
                    className="min-w-[11rem] h-7 border-2 border-dashed border-green-400 rounded px-2 flex items-center cursor-pointer"
                  >
                    {placedCards.elseCondition ? placedCards.elseCondition.text : "Drop condition"}
                  </div>
                  <span>) {"{"}</span>
                </div>
                <div className="ml-16 flex flex-wrap items-center gap-2">
                  <span>System.out.println(</span>
                  <div
                    onClick={() => handleDrop('elseAction')}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop('elseAction')}
                    className="min-w-[10rem] h-7 border-2 border-dashed border-green-400 rounded px-2 flex items-center cursor-pointer"
                  >
                    {placedCards.elseAction ? placedCards.elseAction.text : "Drop action"}
                  </div>
                  <span>);</span>
                </div>
                <div className="ml-12">{"}"}</div>
                <div className="ml-4">{"}"}</div>
                <div>{"}"}</div>
              </div>
            </div>

            {/* Right Side - Cards */}
            <div className="col-span-12 md:col-span-4 flex flex-col">
              <h2 className="text-lg font-semibold mb-4 text-center">Available Cards</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium mb-2">Conditions</h3>
                  <div className="space-y-2 text-black">
                    {availableCards
                      .filter(card => card.type === 'condition')
                      .map(card => (
                        <div
                          key={card.id}
                          draggable
                          onDragStart={() => handleDragStart(card)}
                          onClick={() => setSelectedCard(prev => prev?.id === card.id ? null : card)}
                          className={`p-2 rounded border cursor-pointer transition-colors ${
                            selectedCard?.id === card.id ? 'bg-indigo-100 border-indigo-500 ring-2 ring-indigo-400' : 'bg-white border-gray-200 hover:border-primary'
                          }`}
                        >
                          {card.text}
                        </div>
                      ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Actions</h3>
                  <div className="space-y-2 text-black">
                    {availableCards
                      .filter(card => card.type === 'action')
                      .map(card => (
                        <div
                          key={card.id}
                          draggable
                          onDragStart={() => handleDragStart(card)}
                          onClick={() => setSelectedCard(prev => prev?.id === card.id ? null : card)}
                          className={`p-2 rounded border cursor-pointer transition-colors ${
                            selectedCard?.id === card.id ? 'bg-indigo-100 border-indigo-500 ring-2 ring-indigo-400' : 'bg-white border-gray-200 hover:border-primary'
                          }`}
                        >
                          {card.text}
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section - Controls and Feedback */}
          <div className="mt-6 space-y-4">
            {!gameStarted && (
              <div className="flex justify-center">
                <Button onClick={startGame} className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  Start Game
                </Button>
              </div>
            )}

            {gameStarted && (
              <div className="space-y-4">
                <div className="flex justify-center gap-4">
                  <Button onClick={() => {
                    checkSolution();
                  }} className="flex items-center gap-2">
                    Check Answer
                  </Button>
                  {placedCardsHistory.length > 0 && (
                    <Button 
                      onClick={handleUndo} 
                      variant="outline" 
                      className="flex items-center gap-2"
                    >
                      <Undo2 className="h-4 w-4" />
                      Undo
                    </Button>
                  )}
                </div>

                {showSuccess && (
                  <div className="text-center py-4">
                    <div className="text-green-600 font-bold mb-2">Level Complete! 🎉</div>
                    <Button onClick={nextLevel} className="flex items-center gap-2">
                      Next Level <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}

                {showError && (
                  <div className="text-center py-4">
                    <div className="text-red-600 font-bold mb-2 flex items-center justify-center gap-2">
                      <XCircle className="h-5 w-5" />
                      Wrong Answer! Try Again
                    </div>
                    {isResetting && (
                      <div className="text-sm text-gray-500 mt-2">
                        Resetting in 2 seconds...
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
    </div>
  );
} 