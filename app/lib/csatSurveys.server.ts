// Client quotes shown on the home page and the Our Clients page.
// Surveys with website permission, one per account, newest first.
export const WEBSITE_CSAT_SURVEYS_SQL = `SELECT cs.sf_id, cs.name, cs.account_name, cs.first_name, cs.last_name, cs.title,
				cs.star_rating, cs.refer_likelihood, cs.website_testimonial_blurb,
				cs.permission_for_website, cs.csat_date,
				ar.parent_or_primary_id AS testimonial_article_id
			FROM csat_surveys cs
			LEFT JOIN article_references ar
				ON ar.csat_survey_id = cs.sf_id
				AND ar.parent_relationship_type = 'Testimonial'
			WHERE cs.permission_for_website = 1
				-- One review per account: keep the newest. A review with no date counts as the oldest.
				AND NOT EXISTS (
					SELECT 1 FROM csat_surveys newer
					WHERE newer.permission_for_website = 1
						AND newer.account_name = cs.account_name
						AND newer.sf_id != cs.sf_id
						AND (
							COALESCE(newer.csat_date, '') > COALESCE(cs.csat_date, '')
							OR (COALESCE(newer.csat_date, '') = COALESCE(cs.csat_date, '') AND newer.sf_id > cs.sf_id)
						)
				)
			ORDER BY cs.csat_date DESC
			LIMIT 16`;
