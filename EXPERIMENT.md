# Momentum | From final payment to first deposit

**Research question**

Does showing borrowers what their former monthly payment could become in savings increase funded account openings after payoff?

Hypothesis:
Customers who have successfully completed a loan repayment schedule have demonstrated a recurring payment habit. Presenting an opportunity to redirect a portion of that payment toward savings may reduce the behavioral friction associated with establishing a new savings habit.

## Pilot

When an eligible customer’s final loan payment clears, randomly assign them to one of two groups. Both groups receive the standard payoff confirmation and have access to the same account opening process. Only the treatment group sees Affirm Momentum, an optional preview showing how much they could save by setting aside some or all of their former monthly payment.

### Experimental design

| Parameter | Pilot design |
| --- | --- |
| Eligible population | Customers who qualify for Affirm Money and have no existing Affirm Money account at payoff |
| Unit of randomization | One customer, assigned once even if they pay off multiple loans |
| Allocation | 50% control and 50% treatment |
| Control | Standard payoff confirmation |
| Treatment | Standard confirmation plus the adjustable savings preview |
| Primary observation window | 30 days from assignment to measure funded account conversion |
| Follow-up window | 90 days from assignment to measure repeat deposits and retained balances |

## Measure

For each group, divide the number of customers who open an Affirm Money account and complete a first settled deposit within 30 days by **all customers assigned to that group**. Include customers who never open the notification or interact with the preview.

**Incremental lift = treatment conversion rate − control conversion rate**, expressed in percentage points.

A 5% funded account conversion rate in treatment is not enough to declare success. If control converts at 3%, Momentum adds 2 percentage points. If control converts at 6%, the same 5% result represents a decline of 1 percentage point.

Before launch, use historical conversion rates to plan sample size and agree with Product, Risk, and Compliance on the minimum commercially worthwhile lift and customer protection thresholds. Use the concurrent control group to measure lift. Allow every customer the full 30 days before evaluating conversion.

### Success metrics

| Metric | Definition | What it tells us |
| --- | --- | --- |
| **30-day funded account conversion** | Share of assigned customers who open an account and settle a first deposit within 30 days | Whether Momentum generates additional funded accounts |
| 30-day account opening rate | Share of assigned customers who open an account within 30 days | Whether customers open accounts but stop before funding |
| Average first deposit | Mean first deposit among customers who fund within 30 days | How much new depositors initially contribute |
| 90-day repeat deposit rate | Share of assigned customers with at least two settled deposits by day 90 | Whether customers return to save again |
| 90-day balance per assigned customer | Total Affirm Money balance on day 90 divided by all assigned customers, including those with no account | How much money remains on deposit across the eligible population |

### Customer protection metrics

| Metric | How to monitor it |
| --- | --- |
| Opt-outs | Track the share of customers shown the offer who decline it. Record notification opt-outs separately in both groups. |
| Failed transfers | Compare failed transfers as a share of attempted transfers in each group. |
| Complaints | Compare related complaints per 1,000 assigned customers in each group. |
| Unintended enrollment or transfers | Review every report immediately, regardless of conversion performance. |

## Scale or Kill Decision

For illustration, assume Momentum must increase funded account conversion by **at least 1 percentage point** to justify expansion. Set the actual threshold before launch using deposit economics and operating costs. Compare the 95% confidence interval for incremental lift with that threshold.

| Decision | Criteria |
| --- | --- |
| **Scale** | The lower bound exceeds the minimum lift and customer protection thresholds hold. Expand in stages to eligible customers and review 90-day results before a full rollout. |
| **Iterate** | The interval includes the minimum lift. Examine where customers drop off between preview, account opening, and funding before designing another test. |
| **Kill** | The upper bound falls below the minimum lift after the planned sample and observation window are complete. |
| **Pause** | Stop the pilot immediately if a customer protection threshold is breached or evidence suggests unintended enrollment or transfers. This takes priority over every other decision. |

### Illustrative experiment results

These figures are hypothetical. They do not represent Affirm customer data or results from the demo.

| Metric | Control | Momentum |
| --- | ---: | ---: |
| Customers assigned | 10,000 | 10,000 |
| Accounts opened and funded within 30 days | 300 | 500 |
| Funded account conversion | 3.0% | 5.0% |
| Absolute lift vs. control | — | +2.0 percentage points |
| Relative lift vs. control | — | +66.7% |

At the control rate, 300 of the 10,000 customers offered Momentum would be expected to fund an account. The example yields 500, or **200 incremental funded accounts per 10,000 customers offered Momentum**.

The approximate 95% confidence interval for the difference between the two independent proportions is **+1.46 to +2.54 percentage points**. The lower bound exceeds the illustrative 1-point minimum, so these results would support a staged rollout if customer protection thresholds also held.

---

This independent prototype uses fictional data, records no analytics, and initiates no account applications or transfers. The savings projection is monthly contributions multiplied by the number of months. Goals are milestones, not automatic stopping rules. No experiment results are claimed. A real pilot would require access to internal Affirm infrastructure and customer base.
