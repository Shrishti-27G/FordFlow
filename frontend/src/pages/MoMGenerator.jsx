
import { useState } from "react";
import axios from "axios";
import {
  FileText,
  Plus,
  Trash2,
  Download,
  Sparkles,
  Users,
  MessageSquare,
  CheckCircle2,
  ClipboardList,
  CalendarDays,
  Copy,
  Check,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://localhost:8080/api";

export default function MoMGenerator() {
  const [meetingTitle, setMeetingTitle] = useState("");
  const [meetingDate, setMeetingDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [attendees, setAttendees] = useState([""]);
  const [discussionPoints, setDiscussionPoints] = useState([""]);
  const [decisions, setDecisions] = useState([""]);
  const [actionItems, setActionItems] = useState([
    { description: "", owner: "", dueDate: "", status: "Pending" },
  ]);
  const [nextSteps, setNextSteps] = useState("");
  const [generatedMoM, setGeneratedMoM] = useState("");
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const updateList = (setter, list, index, value) => {
    setter(list.map((item, i) => (i === index ? value : item)));
  };

  const addItem = (setter, list, value) => setter([...list, value]);

  const removeItem = (setter, list, index) => {
    setter(list.filter((_, i) => i !== index));
  };

  const updateAction = (index, field, value) => {
    setActionItems((items) =>
      items.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const preparePayload = () => ({
    meetingTitle,
    meetingDate,
    attendees: attendees.filter((item) => item.trim()),
    discussionPoints: discussionPoints.filter((item) => item.trim()),
    decisions: decisions.filter((item) => item.trim()),
    actionItems: actionItems.filter(
      (item) => item.description.trim() && item.owner.trim() && item.dueDate
    ),
    nextSteps,
  });

  const generateMoM = async () => {
    if (!meetingTitle.trim()) {
      setError("Please enter a meeting title.");
      return;
    }

    if (!meetingDate) {
      setError("Please select the meeting date.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setCopied(false);

      const response = await axios.post(
        `${API_URL}/meetings/generate-mom`,
        preparePayload()
      );

      setGeneratedMoM(
        typeof response.data === "string"
          ? response.data
          : JSON.stringify(response.data, null, 2)
      );
    } catch (err) {
      console.error(err);
      setError("Unable to generate MoM. Please check the backend server.");
    } finally {
      setLoading(false);
    }
  };

  const downloadMoM = async () => {
    if (!meetingTitle.trim()) {
      setError("Please enter a meeting title before downloading.");
      return;
    }

    try {
      setDownloading(true);
      setError("");

      const response = await axios.post(
        `${API_URL}/meetings/download-mom`,
        preparePayload(),
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");

      link.href = url;
      link.download = "Ford_Meeting_MoM.txt";

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      setError("Unable to download MoM. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const copyMoM = async () => {
    if (!generatedMoM) return;

    try {
      await navigator.clipboard.writeText(generatedMoM);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
      setError("Unable to copy. Please copy the text manually.");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/10";

  const labelClass =
    "mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400";

  const sectionCard = "glass rounded-2xl p-5 sm:p-6";

  const SectionHeader = ({ icon: Icon, title, subtitle, color = "blue" }) => (
    <div className="mb-6 flex items-center gap-3">
      <div className={`rounded-xl bg-${color}-500/15 p-3 text-${color}-300`}>
        <Icon size={21} />
      </div>
      <div>
        <h2 className="font-semibold text-white">{title}</h2>
        <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
      </div>
    </div>
  );

  const DynamicList = ({
    title,
    subtitle,
    icon: Icon,
    items,
    setter,
    placeholder,
    addLabel,
  }) => (
    <div className={sectionCard}>
      <SectionHeader icon={Icon} title={title} subtitle={subtitle} />

      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex gap-2">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-xs font-semibold text-slate-400">
              {String(index + 1).padStart(2, "0")}
            </div>

            <input
              className={inputClass}
              value={item}
              onChange={(e) =>
                updateList(setter, items, index, e.target.value)
              }
              placeholder={placeholder}
            />

            <button
              type="button"
              onClick={() => removeItem(setter, items, index)}
              disabled={items.length === 1}
              className="rounded-xl border border-red-400/10 bg-red-400/5 px-3 text-red-300 transition hover:bg-red-400/15 disabled:cursor-not-allowed disabled:opacity-30"
              title="Remove item"
            >
              <Trash2 size={17} />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => addItem(setter, items, "")}
        className="mt-5 flex items-center gap-2 text-sm font-medium text-blue-300 transition hover:text-cyan-300"
      >
        <Plus size={16} />
        {addLabel}
      </button>
    </div>
  );

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-blue-400/15 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 p-6 sm:p-8">
        <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative flex flex-wrap items-center justify-between gap-5">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-cyan-300">
              <Sparkles size={16} />
              MEETING AUTOMATION
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white">
              MoM Generator
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
              Create professional meeting minutes, capture decisions,
              and organize action items in one place.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
            <FileText size={34} className="text-blue-300" />
          </div>
        </div>
      </div>

      {/* Meeting Details */}
      <div className={sectionCard}>
        <SectionHeader
          icon={CalendarDays}
          title="Meeting Details"
          subtitle="Basic information about your meeting"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass}>Meeting Title *</label>
            <input
              className={inputClass}
              value={meetingTitle}
              onChange={(e) => setMeetingTitle(e.target.value)}
              placeholder="Ford Sprint Planning Meeting"
            />
          </div>

          <div>
            <label className={labelClass}>Meeting Date *</label>
            <input
              type="date"
              className={inputClass}
              value={meetingDate}
              onChange={(e) => setMeetingDate(e.target.value)}
            />
          </div>

          <div>
            <label className={labelClass}>Next Steps</label>
            <input
              className={inputClass}
              value={nextSteps}
              onChange={(e) => setNextSteps(e.target.value)}
              placeholder="Complete pending sprint tasks..."
            />
          </div>
        </div>
      </div>

      {/* Attendees */}
      <DynamicList
        title="Attendees"
        subtitle="People who participated in the meeting"
        icon={Users}
        items={attendees}
        setter={setAttendees}
        placeholder="Enter attendee name or role"
        addLabel="Add Attendee"
      />

      {/* Discussion */}
      <DynamicList
        title="Discussion Points"
        subtitle="Important topics discussed during the meeting"
        icon={MessageSquare}
        items={discussionPoints}
        setter={setDiscussionPoints}
        placeholder="Enter discussion point..."
        addLabel="Add Discussion Point"
      />

      {/* Decisions */}
      <DynamicList
        title="Decisions"
        subtitle="Agreements and decisions made by the team"
        icon={CheckCircle2}
        items={decisions}
        setter={setDecisions}
        placeholder="Enter decision..."
        addLabel="Add Decision"
      />

      {/* Action Items */}
      <div className={sectionCard}>
        <SectionHeader
          icon={ClipboardList}
          title="Action Items"
          subtitle="Assign tasks, owners, deadlines and status"
        />

        <div className="space-y-4">
          {actionItems.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-white/10 bg-white/[0.025] p-4 transition hover:border-blue-400/20 sm:p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                  Action Item {String(index + 1).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    removeItem(setActionItems, actionItems, index)
                  }
                  disabled={actionItems.length === 1}
                  className="flex items-center gap-1 text-xs text-red-300 transition hover:text-red-200 disabled:opacity-30"
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Description</label>
                  <input
                    className={inputClass}
                    value={item.description}
                    onChange={(e) =>
                      updateAction(index, "description", e.target.value)
                    }
                    placeholder="Complete pending API development"
                  />
                </div>

                <div>
                  <label className={labelClass}>Assigned Owner</label>
                  <input
                    className={inputClass}
                    value={item.owner}
                    onChange={(e) =>
                      updateAction(index, "owner", e.target.value)
                    }
                    placeholder="Employee name"
                  />
                </div>

                <div>
                  <label className={labelClass}>Due Date</label>
                  <input
                    type="date"
                    className={inputClass}
                    value={item.dueDate}
                    onChange={(e) =>
                      updateAction(index, "dueDate", e.target.value)
                    }
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Status</label>
                  <select
                    className={inputClass}
                    value={item.status}
                    onChange={(e) =>
                      updateAction(index, "status", e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            addItem(setActionItems, actionItems, {
              description: "",
              owner: "",
              dueDate: "",
              status: "Pending",
            })
          }
          className="mt-5 flex items-center gap-2 text-sm font-medium text-blue-300 transition hover:text-cyan-300"
        >
          <Plus size={16} />
          Add Action Item
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={generateMoM}
          disabled={loading || downloading}
          className="glow-button flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <RefreshCw size={18} className="animate-spin" />
          ) : (
            <Sparkles size={18} />
          )}
          {loading ? "Generating..." : "Generate MoM"}
        </button>

        <button
          type="button"
          onClick={downloadMoM}
          disabled={downloading || loading}
          className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-blue-400/30 hover:bg-white/10 disabled:opacity-50"
        >
          {downloading ? (
            <RefreshCw size={18} className="animate-spin" />
          ) : (
            <Download size={18} />
          )}
          {downloading ? "Downloading..." : "Download MoM"}
        </button>
      </div>

      {/* Generated Preview */}
      {generatedMoM && (
        <div className="glass overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-400/10 p-3 text-emerald-300">
                <FileText size={21} />
              </div>
              <div>
                <h2 className="font-semibold text-white">
                  Generated Meeting Minutes
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Your professional MoM is ready
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={copyMoM}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied!" : "Copy MoM"}
            </button>
          </div>

          <div className="p-4 sm:p-6">
            <div className="rounded-xl border border-white/10 bg-slate-950/60 p-5 sm:p-7">
              <div className="mb-5 flex items-center gap-2 border-b border-white/10 pb-4">
                <div className="rounded-lg bg-blue-500/15 p-2 text-blue-300">
                  <FileText size={18} />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-300">
                  Ford Project | Meeting Summary
                </span>
              </div>

              <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-7 text-slate-300">
                {generatedMoM}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
