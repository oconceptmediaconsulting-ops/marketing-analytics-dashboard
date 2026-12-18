INSERT INTO campaign_daily(report_date,channel,spend,leads,customers,revenue) VALUES
('2026-09-01','Paid search',1350,90,14,4200),('2026-09-01','Paid social',980,120,10,3000),('2026-09-01','Email',210,42,9,2700),
('2026-10-01','Paid search',1600,110,20,6200),('2026-10-01','Paid social',1100,145,15,4650),('2026-10-01','Email',240,55,12,3720),
('2026-11-01','Paid search',1700,126,24,7440),('2026-11-01','Paid social',1250,158,18,5580),('2026-11-01','Email',260,63,16,4960)
ON CONFLICT (report_date,channel) DO NOTHING;
