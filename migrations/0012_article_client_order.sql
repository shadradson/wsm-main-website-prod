-- Card order on the Our Clients page: current customers first, then the newest project end date.
-- client_is_current = the article's Account has Client_Status__c 'Active Client'.
-- project_end_date = latest end date of the Account's completed projects; null while a project is in progress.
ALTER TABLE articles ADD COLUMN client_is_current INTEGER DEFAULT 0;
ALTER TABLE articles ADD COLUMN project_end_date TEXT;
