import { Trace } from './types';

export const securityScanTrace: Trace = {
  id: 'sec-scan-001',
  name: 'Security Scan Agent',
  description: 'Multi-agent penetration test: recon → scanning → analysis → report',
  totalDuration: 187000,
  totalCost: 0.47,
  nodes: [
    { id: 'n1', label: 'Target Analysis', type: 'llm', status: 'success', duration: 2100, cost: 0.03, tokens: 1840, description: 'AI planner analyzes target URL to determine scan strategy. Identifies web application on port 443 with WordPress CMS.', input: '{"target": "example.com", "scan_type": "full"}', output: '{"target_type": "web_app", "cms": "wordpress", "strategy": ["port_scan", "vuln_scan", "ssl_check"]}' },
    { id: 'n2', label: 'Port Scan (nmap)', type: 'tool', status: 'success', duration: 45000, cost: 0.0, tokens: 0, description: 'Runs nmap TCP SYN scan on top 1000 ports. Discovers 4 open ports: 22 (SSH), 80 (HTTP), 443 (HTTPS), 3306 (MySQL).', input: '{"command": "nmap -sS -T4 --top-ports 1000 example.com"}', output: '{"open_ports": [22, 80, 443, 3306], "os_guess": "Linux 5.x"}' },
    { id: 'n3', label: 'Subdomain Enum', type: 'tool', status: 'success', duration: 28000, cost: 0.0, tokens: 0, description: 'Subfinder discovers 12 subdomains including staging.example.com and api.example.com.', input: '{"command": "subfinder -d example.com"}', output: '{"subdomains": ["staging.example.com", "api.example.com", "mail.example.com"], "count": 12}' },
    { id: 'n4', label: 'Vuln Scan (nuclei)', type: 'tool', status: 'success', duration: 120000, cost: 0.0, tokens: 0, description: 'Nuclei runs 4,200 templates against target. Finds 3 critical, 7 high, 12 medium vulnerabilities including exposed wp-config.php.', input: '{"command": "nuclei -u example.com -severity critical,high,medium"}', output: '{"critical": 3, "high": 7, "medium": 12, "findings": ["CVE-2024-1234", "exposed-config", "weak-tls"]}' },
    { id: 'n5', label: 'SSL/TLS Check', type: 'tool', status: 'success', duration: 8000, cost: 0.0, tokens: 0, description: 'Checks SSL certificate validity and cipher suites. Certificate expires in 12 days. TLS 1.0 still enabled.', input: '{"command": "nmap --script ssl-enum-ciphers example.com"}', output: '{"cert_days_remaining": 12, "tls_1_0": true, "weak_ciphers": 2}' },
    { id: 'n6', label: 'AI Analysis', type: 'llm', status: 'success', duration: 3200, cost: 0.08, tokens: 4200, description: 'AI analyzer correlates all findings. Identifies attack chain: exposed config → database credentials → full compromise. CVSS base score: 9.8.', input: '{"findings": "all_scan_results"}', output: '{"attack_chains": 2, "max_cvss": 9.8, "critical_path": "config_exposure → db_access → rce"}' },
    { id: 'n7', label: 'Report Generation', type: 'output', status: 'success', duration: 1800, cost: 0.04, tokens: 2100, description: 'Generates executive summary and technical report with remediation steps. Priority: patch WordPress, rotate credentials, disable TLS 1.0.', input: '{"analysis_results": "..."}', output: '{"report_url": "/reports/sec-scan-001.html", "pages": 12}' },
  ],
  edges: [
    { source: 'n1', target: 'n2' },
    { source: 'n1', target: 'n3' },
    { source: 'n1', target: 'n5' },
    { source: 'n2', target: 'n4' },
    { source: 'n3', target: 'n4' },
    { source: 'n4', target: 'n6' },
    { source: 'n5', target: 'n6' },
    { source: 'n6', target: 'n7' },
  ],
};

export const dataScienceTrace: Trace = {
  id: 'ds-pipeline-001',
  name: 'Data Science Pipeline',
  description: 'End-to-end ML pipeline: ingest → clean → engineer → train → evaluate → deploy',
  totalDuration: 94000,
  totalCost: 0.31,
  nodes: [
    { id: 'd1', label: 'Data Loading', type: 'input', status: 'success', duration: 3200, cost: 0.0, tokens: 0, description: 'Loads customer churn dataset from PostgreSQL. 50,847 rows × 21 columns. Memory: 8.2MB.', input: '{"source": "postgresql://db/customers", "query": "SELECT * FROM churn_data"}', output: '{"rows": 50847, "columns": 21, "memory_mb": 8.2}' },
    { id: 'd2', label: 'Schema Detection', type: 'llm', status: 'success', duration: 1500, cost: 0.02, tokens: 980, description: 'AI detects column types and relationships. Identifies target variable (churned), 3 categorical features, 17 numeric features.', input: '{"sample_rows": 5, "column_names": "..."}', output: '{"target": "churned", "categorical": 3, "numeric": 17, "date_cols": 1}' },
    { id: 'd3', label: 'Data Cleaning', type: 'transform', status: 'success', duration: 4800, cost: 0.0, tokens: 0, description: 'Handles 342 missing values (0.67%). Removes 12 duplicates. Caps outliers in monthly_charges at 99th percentile.', input: '{"strategy": "auto"}', output: '{"missing_filled": 342, "duplicates_removed": 12, "outliers_capped": 47}' },
    { id: 'd4', label: 'Feature Engineering', type: 'llm', status: 'success', duration: 2800, cost: 0.05, tokens: 2400, description: 'AI suggests 8 new features: tenure_bucket, charge_per_month_ratio, contract_risk_score, support_call_frequency. Creates interaction terms.', input: '{"existing_features": 21}', output: '{"new_features": 8, "total_features": 29, "top_suggestion": "contract_risk_score"}' },
    { id: 'd5', label: 'Model Training', type: 'tool', status: 'success', duration: 67000, cost: 0.12, tokens: 0, description: 'Trains XGBoost, Random Forest, and Logistic Regression with 5-fold cross-validation. XGBoost wins: AUC=0.94, F1=0.87.', input: '{"models": ["xgboost", "rf", "logistic"], "cv_folds": 5}', output: '{"best_model": "xgboost", "auc": 0.94, "f1": 0.87, "accuracy": 0.91}' },
    { id: 'd6', label: 'Model Evaluation', type: 'llm', status: 'success', duration: 2200, cost: 0.04, tokens: 1800, description: 'AI interprets results: top predictors are contract_type (0.23), tenure (0.19), monthly_charges (0.15). Identifies at-risk customer segment.', input: '{"model_results": "..."}', output: '{"top_features": ["contract_type", "tenure", "monthly_charges"], "risk_segment": "month-to-month, <6mo tenure"}' },
    { id: 'd7', label: 'Visualization', type: 'transform', status: 'success', duration: 3500, cost: 0.0, tokens: 0, description: 'Generates 6 charts: ROC curve, feature importance, confusion matrix, churn probability distribution, SHAP summary, risk heatmap.', input: '{"chart_types": 6}', output: '{"charts_generated": 6, "export_format": "png"}' },
    { id: 'd8', label: 'Report & Deploy', type: 'output', status: 'success', duration: 4200, cost: 0.06, tokens: 3100, description: 'Generates business report with actionable insights. Deploys model as API endpoint. Estimated impact: reduce churn by 23% = $1.2M annual savings.', input: '{"include": ["report", "api", "dashboard"]}', output: '{"api_endpoint": "/api/predict-churn", "report_pages": 8, "estimated_savings": "$1.2M"}' },
  ],
  edges: [
    { source: 'd1', target: 'd2' },
    { source: 'd2', target: 'd3' },
    { source: 'd3', target: 'd4' },
    { source: 'd4', target: 'd5' },
    { source: 'd5', target: 'd6' },
    { source: 'd5', target: 'd7' },
    { source: 'd6', target: 'd8' },
    { source: 'd7', target: 'd8' },
  ],
};

export const demoTraces = [securityScanTrace, dataScienceTrace];
