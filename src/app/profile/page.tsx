"use client";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import NavigationHeader from "@/components/NavigationHeader";
import ProfileHeader from "./_components/ProfileHeader";
import { ChevronRight, Code, ListVideo, Loader2, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CodeBlock from "./_components/CodeBlock";
import ScanResultBlock from "./_components/ScanResultBlock";
import ProfileData from "./_components/ProfileData";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { toast } from "sonner";
import { Id } from "../../../convex/_generated/dataModel";

const TABS = [
  {
    id: "executions",
    label: "Code Executions",
    icon: ListVideo,
  },
];

function ProfilePage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"executions" | "starred">("executions");
  const deleteExecution = useMutation(api.codeExecutions.deleteExecution);

  const {
    userStats,
    userData,
    executions,
    executionStatus,
    isLoadingExecutions,
    loadMore,
  } = ProfileData();

  const handleLoadMore = () => {
    if (executionStatus === "CanLoadMore") loadMore(5);
  };

  const handleDelete = async (executionId: Id<"codeExecutions">) => {
    try {
      await deleteExecution({ executionId });
      toast.success("Execution deleted successfully");
    } catch (error) {
      toast.error("Failed to delete execution");
      console.error("Delete error:", error);
    }
  };

  if (!user && isLoaded) return router.push("/");

  return (
    <div className="min-h-screen bg-[#181c1f]">
      <NavigationHeader />
      <div className="max-w-7xl mx-auto px-4 py-12">
        {userStats && userData && (
          <ProfileHeader
            userStats={userStats}
            userData={userData}
            user={user!}
          />
        )}

        <div className="bg-[#181c1f] rounded-3xl shadow-2xl shadow-black/50 border border-white/10 backdrop-blur-xl overflow-hidden">
          <div className="border-b border-white/10">
            <div className="flex space-x-1 p-4">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as "executions" | "starred")}
                  className={`group flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all duration-200 relative overflow-hidden ${
                    activeTab === tab.id
                      ? "text-white"
                      : "text-white/60 hover:text-white/80"
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-white/10 rounded-lg"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                  <tab.icon className="w-4 h-4 relative z-10" />
                  <span className="text-sm font-medium relative z-10">
                    {tab.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-6"
            >
              {activeTab === "executions" && (
                <div className="space-y-6">
                  {executions?.map((execution) => {
                    return (
                      <div
                        key={execution._id}
                        className="group rounded-xl overflow-hidden transition-all duration-300 hover:border-white/20 hover:shadow-md hover:shadow-white/10"
                      >
                        <div className="flex items-center justify-between p-4 bg-[#181c1f] border border-white/10 rounded-t-xl">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-white">
                                {execution.language.toUpperCase()}
                              </span>
                              <span className="text-xs text-white/40">•</span>
                              <span className="text-xs text-white/40">
                                {new Date(execution._creationTime).toLocaleString()}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-xs px-2 py-0.5 rounded-full ${
                                  execution.error
                                    ? "bg-white/10 text-white"
                                    : "bg-white/10 text-white"
                                }`}
                              >
                                {execution.error ? "Error" : "Success"}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleDelete(execution._id)}
                            className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                            title="Delete execution"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 bg-[#181c1f] rounded-b-xl border border-t-0 border-white/10">
                          <div>
                            <CodeBlock
                              code={execution.code}
                              language={execution.language}
                            />
                          </div>
                          <div>
                            <ScanResultBlock
                              output={execution.output || ""}
                              error={execution.error}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {isLoadingExecutions ? (
                    <div className="text-center py-12">
                      <Loader2 className="w-12 h-12 text-white/40 mx-auto mb-4 animate-spin" />
                      <h3 className="text-lg font-medium text-white/60 mb-2">
                        Loading code executions...
                      </h3>
                    </div>
                  ) : (
                    executions.length === 0 && (
                      <div className="text-center py-12">
                        <Code className="w-12 h-12 text-white/40 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-white/60 mb-2">
                          No code executions yet
                        </h3>
                        <p className="text-white/40">
                          Start coding to see your execution history!
                        </p>
                      </div>
                    )
                  )}

                  {executionStatus === "CanLoadMore" && (
                    <div className="flex justify-center mt-8">
                      <button
                        onClick={handleLoadMore}
                        className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg flex items-center gap-2 transition-colors"
                      >
                        Load More
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
