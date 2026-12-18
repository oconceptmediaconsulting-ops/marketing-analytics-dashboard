CREATE TABLE campaign_daily (
  campaign_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  report_date date NOT NULL,
  channel text NOT NULL,
  spend numeric(12,2) NOT NULL CHECK (spend >= 0),
  leads integer NOT NULL CHECK (leads >= 0),
  customers integer NOT NULL CHECK (customers BETWEEN 0 AND leads),
  revenue numeric(12,2) NOT NULL CHECK (revenue >= 0),
  UNIQUE (report_date, channel)
);
ALTER TABLE campaign_daily ENABLE ROW LEVEL SECURITY;
-- No public policies: sample queries run as the owner in a local SQL editor.
CREATE VIEW campaign_channel_month WITH (security_invoker = true) AS
SELECT date_trunc('month', report_date)::date AS month, channel,
SUM(spend) AS spend, SUM(leads) AS leads, SUM(customers) AS customers,
SUM(revenue) AS revenue, SUM(revenue)/NULLIF(SUM(spend),0) AS roas,
SUM(spend)/NULLIF(SUM(leads),0) AS cpl,
SUM(customers)::numeric/NULLIF(SUM(leads),0) AS conversion_rate
FROM campaign_daily GROUP BY 1,2;
