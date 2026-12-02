-- Client payments against invoices (2 Dec 2026): what a client sent, read from the bank, kept apart from
-- Finance > Transactions so nothing counts twice. Used by the client statement (Invoices > Clients > Statement).
-- Safe to run again.
alter table finance drop constraint if exists finance_kind_check;
alter table finance add constraint finance_kind_check check (kind in ('tx', 'settings', 'recurring', 'invoice', 'receipt'));
