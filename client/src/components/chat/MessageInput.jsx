import React from "react";
import axios from "axios";

export function MessageInput({
  newMessageText,
  setNewMessageText,
  sendMessage,
  sendFile,
  showAIAssistant,
  setShowAIAssistant,
  aiLogo,
  aiQuestion,
  setAiQuestion,
  aiResponse,
  aiLoading,
  askAI,
  handleAiKeyDown,
}) {
  
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(e);
    }
  };

  return (
    <form className="flex gap-2 relative" onSubmit={sendMessage}>
      <textarea
        value={newMessageText}
        onChange={(ev) => setNewMessageText(ev.target.value)}
        placeholder="Type your message here..."
        className="bg-background flex-grow border border-input rounded-md p-2 text-sm md:text-base resize-none focus:outline-none focus:ring-2 focus:ring-ring"
        rows={1}
        onKeyDown={handleKeyDown}
      />
      <button
        type="button"
        onClick={() => setShowAIAssistant((prev) => !prev)}
        className="bg-secondary p-2 text-secondary-foreground rounded-md border border-border flex items-center justify-center hover:bg-secondary/80 transition-colors"
        title="AI Assistant"
      >
        <img src={aiLogo} alt="AI Assistant" className="w-4 h-4 md:w-5 md:h-5" />
      </button>

      <label className="bg-secondary p-2 text-secondary-foreground cursor-pointer rounded-md border border-border flex items-center justify-center hover:bg-secondary/80 transition-colors">
        <input type="file" className="hidden" onChange={sendFile} />
        <span className="text-sm md:text-base">📎</span>
      </label>

      <button
        type="submit"
        className="bg-primary p-2 text-primary-foreground flex items-center justify-center rounded-md hover:bg-primary/90 transition-colors"
      >
        <span className="text-sm md:text-base">➤</span>
      </button>
      
      {showAIAssistant && (
        <div
          className={`absolute bottom-12 z-50 bg-popover text-popover-foreground shadow-lg rounded-md border border-border flex flex-col
            right-0 w-full max-w-sm h-80
            md:right-16 md:w-96 md:h-96`}
        >
          <div className="flex items-center justify-between p-3 border-b">
            <h3 className="text-sm font-semibold">AI Assistant</h3>
            <button
              onClick={() => setShowAIAssistant(false)}
              className="text-muted-foreground hover:text-foreground text-lg font-bold"
            >
              ×
            </button>
          </div>

          <div className="flex-grow flex flex-col overflow-hidden">
            <div className="flex-grow overflow-y-auto p-3 bg-muted/50">
              {aiLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="animate-spin border-2 border-muted-foreground/30 border-t-primary w-5 h-5 rounded-full"></div>
                </div>
              ) : aiResponse ? (
                <div className="text-sm text-foreground whitespace-pre-wrap">{aiResponse}</div>
              ) : (
                <div className="text-sm text-muted-foreground text-center">
                  AI response will appear here...
                </div>
              )}
            </div>

            <div className="p-3 border-t bg-popover">
              <textarea
                className="bg-background w-full border border-input rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                placeholder="Ask your question..."
                rows="2"
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                onKeyDown={handleAiKeyDown}
              />
              <button
                type="button"
                onClick={askAI}
                disabled={aiLoading || !aiQuestion.trim()}
                className="mt-2 w-full bg-primary text-primary-foreground text-sm py-2 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {aiLoading ? "Sending..." : "Send"}
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
