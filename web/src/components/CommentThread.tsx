import React, { useEffect, useState } from "react";

interface Comment {
  id: string;
  task_id: string;
  author_id: string;
  body: string;
  created_at: string;
}

interface Props {
  taskId: string;
}

export function CommentThread({ taskId }: Props) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [draft, setDraft] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/v1/comments?task_id=${taskId}`)
      .then((r) => r.json())
      .then(setComments);
  }, [taskId]);

  const submit = async () => {
    if (!draft.trim()) return;
    setSubmitting(true);
    const res = await fetch("/api/v1/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task_id: taskId, body: draft }),
    });
    if (res.ok) {
      const c: Comment = await res.json();
      setComments((prev) => [...prev, c]);
      setDraft("");
    }
    setSubmitting(false);
  };

  return (
    <div className="comment-thread">
      <ul className="comment-thread__list">
        {comments.map((c) => (
          <li key={c.id} className="comment-thread__item">
            <span className="comment-thread__author">{c.author_id}</span>
            <p className="comment-thread__body">{c.body}</p>
          </li>
        ))}
      </ul>
      <div className="comment-thread__compose">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a comment…"
          className="comment-thread__input"
          rows={3}
        />
        <button onClick={submit} disabled={submitting || !draft.trim()} className="comment-thread__btn">
          {submitting ? "Posting…" : "Comment"}
        </button>
      </div>
    </div>
  );
}
