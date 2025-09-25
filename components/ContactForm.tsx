"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Send, CheckCircle } from "lucide-react"

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="bg-black/20 backdrop-blur-sm rounded-lg p-8 border border-white/10 text-center">
        <div className="flex justify-center mb-4">
          <CheckCircle className="h-12 w-12 text-green-400" />
        </div>
        <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
        <p className="text-white/70 mb-6">Thank you for reaching out. I'll get back to you soon.</p>
        <Button
          variant="outline"
          onClick={() => setIsSubmitted(false)}
          className="border-white/20 hover:bg-white/10 hover:text-white"
        >
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-white/70">
              Name
            </label>
            <Input
              id="name"
              placeholder="Your name"
              required
              className="bg-black/20 border-white/10 focus:border-green-400/50 text-white"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-white/70">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="Your email address"
              required
              className="bg-black/20 border-white/10 focus:border-green-400/50 text-white"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="subject" className="text-sm font-medium text-white/70">
            Subject
          </label>
          <Input
            id="subject"
            placeholder="What is this regarding?"
            required
            className="bg-black/20 border-white/10 focus:border-green-400/50 text-white"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-white/70">
            Message
          </label>
          <Textarea
            id="message"
            placeholder="Tell me about your project..."
            rows={6}
            required
            className="bg-black/20 border-white/10 focus:border-green-400/50 text-white resize-none"
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-green-400 hover:bg-green-500 text-black font-medium"
      >
        {isSubmitting ? (
          <span className="flex items-center">
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-black"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Sending...
          </span>
        ) : (
          <span className="flex items-center">
            <Send className="mr-2 h-4 w-4" /> Send Message
          </span>
        )}
      </Button>
    </form>
  )
}
