"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Bot, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

export default function ChatBotModal() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: "user" | "bot"; text: string }[]>([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Bonjour 👋 Je suis votre assistant Sofacare. Comment puis-je vous aider ?" },
      ]);
    }, 600);
    setInput("");
  };

  return (
    <>
      {/* Floating Chat Icon */}
      <Button
        onClick={() => setOpen(true)}
        size="icon"
        className="fixed bottom-6 right-6 h-14 w-24 rounded-full shadow-lg bg-blue-500 hover:bg-blue-800 text-white z-50"
      >
        <Bot className="size-8" />
      </Button>

      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Centered Chat Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
            >
              <div className="w-full max-w-2xl   shadow-2xl rounded-md overflow-hidden relative">
                <CardHeader className="flex justify-between items-center bg-blue-500 text-white  py-3 px-4">
                  <h3 className="font-semibold text-lg">Assistant SAV</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setOpen(false)}
                    className="text-white hover:bg-white/40"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </CardHeader>

                <CardContent className="bg-white p-4 h-96 flex flex-col">
                  <div className="flex-1 overflow-y-auto space-y-3 mb-3">
                    {messages.length === 0 ? (
                      <p className="text-sm text-gray-500 text-center mt-10">
                        💬 Démarrez la conversation avec votre assistant crédit.
                      </p>
                    ) : (
                      messages.map((msg, i) => (
                        <div
                          key={i}
                          className={`flex ${
                            msg.sender === "user" ? "justify-end" : "justify-start"
                          }`}
                        >
                          <div
                            className={`px-3 py-2 rounded-xl text-sm ${
                              msg.sender === "user"
                                ? "bg-blue-500 text-white"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Écrivez votre message..."
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    />
                    <Button className="h-full w-16 bg-blue-500" onClick={handleSend}><ArrowUp/></Button>
                  </div>
                </CardContent>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
