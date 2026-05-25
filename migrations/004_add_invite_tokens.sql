CREATE TABLE invite_tokens (
    token      TEXT PRIMARY KEY,
    org_id     UUID NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
    created_by UUID NOT NULL REFERENCES users(id),
    used_by    UUID REFERENCES users(id),
    expires_at TIMESTAMPTZ NOT NULL,
    used_at    TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE tasks
    ADD COLUMN due_date TIMESTAMPTZ,
    ADD COLUMN labels  TEXT[] NOT NULL DEFAULT '{}';

DROP INDEX idx_tasks_assignee;
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id) WHERE assignee_id IS NOT NULL;
