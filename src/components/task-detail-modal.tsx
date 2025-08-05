"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  X,
  Calendar,
  Clock,
  UserIcon,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Edit,
  Trash2,
  CalendarDays,
  FileText,
  Tag,
} from "lucide-react"

interface Task {
  id: number
  title: string
  description: string
  status: "Todo" | "In Progress" | "Done"
  deadline: string
  assignee_id: number
  assignee_name: string
  created_at: string
}

interface TaskDetailModalProps {
  task: Task
  onClose: () => void
  onEdit: (task: Task) => void
  onDelete: (taskId: number) => void
  onStatusChange: (taskId: number, status: string) => void
}

export default function TaskDetailModal({ task, onClose, onEdit, onDelete, onStatusChange }: TaskDetailModalProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Todo":
        return "bg-slate-100 text-slate-800 border-slate-200"
      case "In Progress":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Done":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Todo":
        return <Clock className="h-4 w-4" />
      case "In Progress":
        return <TrendingUp className="h-4 w-4" />
      case "Done":
        return <CheckCircle2 className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const isOverdue = (deadline: string) => {
    return new Date(deadline) < new Date() && new Date(deadline).toDateString() !== new Date().toDateString()
  }

  const getDaysUntilDeadline = (deadline: string) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)
    const diffTime = deadlineDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const daysUntil = getDaysUntilDeadline(task.deadline)
  const isTaskOverdue = isOverdue(task.deadline)

  // Simple avatar component
  const SimpleAvatar = ({ name, size = "h-10 w-10" }: { name: string; size?: string }) => {
    const initials = name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()

    return (
      <div
        className={`inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium ${size}`}
      >
        {initials}
      </div>
    )
  }

  // Simple separator component
  const SimpleSeparator = () => <div className="w-full h-px bg-gray-200 my-6"></div>

  const handleStatusChange = (newStatus: string) => {
    onStatusChange(task.id, newStatus)
  }

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this task?")) {
      onDelete(task.id)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-hidden bg-white/95 backdrop-blur-md border-white/20">
        {/* Header */}
        <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <CardTitle className="text-xl font-bold mb-2">{task.title}</CardTitle>
              <div className="flex items-center gap-2">
                <Badge className={`${getStatusColor(task.status)} flex items-center gap-1 font-medium border`}>
                  {getStatusIcon(task.status)}
                  {task.status}
                </Badge>
                {isTaskOverdue && task.status !== "Done" && (
                  <Badge className="bg-red-100 text-red-800 border-red-200 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    Overdue
                  </Badge>
                )}
              </div>
            </div>
            <Button size="sm" variant="ghost" onClick={onClose} className="text-white hover:bg-white/20 h-8 w-8 p-0">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        {/* Content */}
        <CardContent className="p-0 overflow-y-auto max-h-[calc(90vh-200px)]">
          <div className="p-6 space-y-6">
            {/* Description */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <FileText className="h-5 w-5 text-gray-500" />
                <h3 className="text-lg font-semibold text-gray-900">Description</h3>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{task.description}</p>
              </div>
            </div>

            <SimpleSeparator />

            {/* Task Details */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Tag className="h-5 w-5 text-gray-500" />
                <h3 className="text-lg font-semibold text-gray-900">Task Details</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Assignee */}
                <div className="bg-white border rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <UserIcon className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-600">Assigned To</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <SimpleAvatar name={task.assignee_name} size="h-8 w-8" />
                    <div>
                      <p className="font-medium text-gray-900">{task.assignee_name}</p>
                      <p className="text-xs text-gray-500">Team Member</p>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div className="bg-white border rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Tag className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-600">Current Status</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(task.status)}
                    <span className="font-medium text-gray-900">{task.status}</span>
                  </div>
                </div>

                {/* Deadline */}
                <div className="bg-white border rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-600">Deadline</span>
                  </div>
                  <div>
                    <p
                      className={`font-medium ${isTaskOverdue ? "text-red-600" : daysUntil <= 3 ? "text-orange-600" : "text-gray-900"}`}
                    >
                      {formatDate(task.deadline)}
                    </p>
                    {!isTaskOverdue && task.status !== "Done" && (
                      <p className="text-xs text-gray-500 mt-1">
                        {daysUntil === 0
                          ? "Due today"
                          : daysUntil === 1
                            ? "1 day remaining"
                            : `${daysUntil} days remaining`}
                      </p>
                    )}
                    {isTaskOverdue && task.status !== "Done" && (
                      <p className="text-xs text-red-500 font-medium mt-1">Task is overdue</p>
                    )}
                  </div>
                </div>

                {/* Created Date */}
                <div className="bg-white border rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <CalendarDays className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-600">Created</span>
                  </div>
                  <p className="font-medium text-gray-900">{formatDateTime(task.created_at)}</p>
                </div>
              </div>
            </div>

            <SimpleSeparator />

            {/* Quick Actions */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="flex flex-wrap gap-2">
                {task.status !== "Done" && (
                  <Button
                    onClick={() => handleStatusChange("Done")}
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Mark as Done
                  </Button>
                )}
                {task.status !== "In Progress" && task.status !== "Done" && (
                  <Button
                    onClick={() => handleStatusChange("In Progress")}
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Start Progress
                  </Button>
                )}
                {task.status === "Done" && (
                  <Button
                    onClick={() => handleStatusChange("In Progress")}
                    size="sm"
                    variant="outline"
                    className="border-blue-200 text-blue-600 hover:bg-blue-50"
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Reopen Task
                  </Button>
                )}
                {task.status === "In Progress" && (
                  <Button
                    onClick={() => handleStatusChange("Todo")}
                    size="sm"
                    variant="outline"
                    className="border-slate-200 text-slate-600 hover:bg-slate-50"
                  >
                    <Clock className="h-4 w-4 mr-2" />
                    Move to Todo
                  </Button>
                )}
              </div>
            </div>

            {/* Task Progress Indicator */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border">
              <h4 className="font-medium text-gray-900 mb-2">Task Progress</h4>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">
                      {task.status === "Done" ? "100%" : task.status === "In Progress" ? "50%" : "0%"}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        task.status === "Done"
                          ? "bg-green-500 w-full"
                          : task.status === "In Progress"
                            ? "bg-blue-500 w-1/2"
                            : "bg-gray-400 w-0"
                      }`}
                    ></div>
                  </div>
                </div>
                <div className="text-2xl">
                  {task.status === "Done" ? "🎉" : task.status === "In Progress" ? "⚡" : "📋"}
                </div>
              </div>
            </div>
          </div>
        </CardContent>

        {/* Footer Actions */}
        <div className="border-t bg-gray-50/50 p-4">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Task ID: #{task.id} • Created {formatDateTime(task.created_at)}
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => onEdit(task)}
                variant="outline"
                size="sm"
                className="bg-white hover:bg-blue-50 border-blue-200 text-blue-600"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit Task
              </Button>
              <Button
                onClick={handleDelete}
                variant="outline"
                size="sm"
                className="bg-white hover:bg-red-50 border-red-200 text-red-600"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
