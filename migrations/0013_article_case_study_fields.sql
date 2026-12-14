-- Case study fields on articles, from Article__c in Salesforce.
-- service = Service__c, the WSM service line; the Case Studies page shows Case Study articles that have one.
-- industry = Industry__c. result_N_value and result_N_label = the three result tiles.
-- The article name comes from Title__c when it is set (Article Name holds 80 characters at most).
ALTER TABLE articles ADD COLUMN service TEXT;
ALTER TABLE articles ADD COLUMN industry TEXT;
ALTER TABLE articles ADD COLUMN result_1_value TEXT;
ALTER TABLE articles ADD COLUMN result_1_label TEXT;
ALTER TABLE articles ADD COLUMN result_2_value TEXT;
ALTER TABLE articles ADD COLUMN result_2_label TEXT;
ALTER TABLE articles ADD COLUMN result_3_value TEXT;
ALTER TABLE articles ADD COLUMN result_3_label TEXT;
