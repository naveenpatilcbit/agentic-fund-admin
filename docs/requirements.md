# Fund Bank Reconciliation Requirements

## 1. Purpose

This document captures the business requirements for a fund bank reconciliation capability used by fund admins and fund accountants. The goal is to ensure that money movements recorded in the fund management application balance against actual bank statement activity for each fund and its bank accounts.

The requirement scope includes all major fund cash movement events, not a phased subset.

## 2. Users

### Primary users
- Fund Admin
- Fund Accountant

### Secondary stakeholders
- General Partner (GP)
- Limited Partner (LP)

GP and LP are business parties within the fund lifecycle, but the direct operators of reconciliation are Fund Admins and Fund Accountants.

## 3. Business Context

A fund has one or more bank accounts. Over the lifecycle of the fund, the system records multiple financial events that should be reflected in the bank:

- Capital calls raised to partners
- Receipts collected from partners
- Investment outflows to portfolio companies
- Expenses paid to manage the fund
- Management fee related cash movements
- Income received, such as bank interest or company dividends
- Cash received from sale of investments

The application does not rely on a single source creating the expected side of reconciliation. Instead, reconciliation determines whether bank statement transactions and fund events recorded in the system economically balance.

## 4. In Scope

- Reconciliation for all bank statement transactions belonging to a fund's bank accounts
- Matching of bank transactions against system-recorded fund events
- Support for capital calls, receipts, investments, expenses, incomes, and sale proceeds
- Automatic and manual matching workflows
- Partial, combined, one-to-one, one-to-many, and many-to-one reconciliation patterns
- Exception identification and user-driven resolution
- Creation of a receipt during reconciliation when a capital call matches a bank transaction but no receipt exists yet

## 5. Out of Scope

- Multi-currency reconciliation
- Cross-fund reconciliation
- Rare adjustment flows where a receipt exists without a capital call and requires creation of an adjustment notice

## 6. Core Business Entities

### Fund
- The legal/entity structure for which financial activity is managed
- A fund can have multiple bank accounts

### Bank Account
- An account belonging to a specific fund
- Bank statement transactions belong to a bank account

### Partner
- An investor/participant in the fund
- Types:
  - GP
  - LP

### Capital Call Notice
- A notice requesting money from partners
- Represents an expected collection obligation

### Receipt
- A record of money received from a partner
- Usually linked to a capital call notice
- In some cases may be created during reconciliation if a matching bank transaction exists but no receipt has been recorded yet

### Investment
- A cash outflow from the fund into an investee/company/instrument

### Expense
- A cash outflow to pay operational or administrative costs

### Income
- A cash inflow such as interest or dividends

### Sale Proceeds
- A cash inflow resulting from disposal or sale of an investment

### Bank Statement Transaction
- A transaction imported from a bank statement
- Required fields:
  - transaction date
  - amount
  - description
- Optional fields may exist but are not required for matching

### Reconciliation Match
- A confirmed relationship between one or more bank statement transactions and one or more system events

### Reconciliation Exception
- An unresolved item requiring user review because the bank and system activity do not yet balance clearly

## 7. Reconciliation Objective

For each fund, users must be able to reconcile bank statement transactions against relevant events recorded in the application so that:

- matched activity is clearly identified
- unmatched items remain visible
- partial and combined settlements are supported
- users can resolve discrepancies and maintain a balanced operational view

Reconciliation is performed within the same fund only. A bank transaction from one fund must not be reconciled against events belonging to another fund.

## 8. Supported Transaction Categories

The reconciliation engine must support matching bank statement transactions against these categories of events:

- Capital call related receipts
- Investments
- Expenses
- Management fee related transactions
- Income
- Sale proceeds

## 9. Matching Requirements

### 9.1 Matching basis

Matching may be determined using one or more of the following:

- amount
- transaction date
- description
- optional partner/account/reference information when available

### 9.2 Match patterns

The system must support:

- one-to-one matching
- one-to-many matching
- many-to-one matching

Examples:
- one receipt matched to one bank transaction
- one system event matched to multiple bank transactions
- multiple notices for the same partner matched to a single bank transaction

### 9.3 Matching methods

The system must support both:

- automatic matching based on available business rules
- manual matching by users when automatic matching is insufficient

### 9.4 Match confidence

The system should distinguish between:

- strong/exact matches
- likely matches requiring confirmation
- ambiguous matches requiring user action

## 10. Capital Call and Receipt Requirements

Capital call reconciliation is a primary use case.

### 10.1 Standard flow
- A capital call notice is raised
- A receipt may later be recorded in the system
- A bank statement transaction reflects the money received
- Reconciliation links the receipt and bank transaction

### 10.2 Receipt creation during reconciliation
- If a capital call notice exists but no receipt exists
- and a bank transaction clearly matches that notice
- then the user must be able to create a receipt from the reconciliation flow
- and reconcile that newly created receipt against the bank transaction

### 10.3 Partial receipts
- A capital call may be settled through multiple partial bank receipts
- The system must track what portion has been received and what remains outstanding

### 10.4 Combined receipts
- A single bank transaction may represent payment for multiple notices for the same partner
- The system must allow reconciliation of one bank transaction against multiple notices/receipts for that same partner

### 10.5 Short and excess payments
- The system must support payments that are less than the expected notice amount
- The system must support payments that are greater than the expected notice amount
- Residual differences must remain visible until resolved

## 11. Requirements for Other Event Types

### Investments
- Users must be able to match investment outflows against bank debits
- Partial or split settlement must be supported where applicable

### Expenses
- Users must be able to match expense records against bank debits

### Management Fees
- Users must be able to match management fee related system entries against bank transactions

### Income
- Users must be able to match inflows such as bank interest or dividends against bank credits

### Sale Proceeds
- Users must be able to match realized sale proceeds against bank credits

## 12. Exception Handling Requirements

The system must identify and surface at least the following exception scenarios:

- unmatched bank transaction
- unmatched system event
- partial receipt
- combined receipt
- overpayment
- short payment
- ambiguous match candidate
- amount mismatch
- timing difference between bank date and system event date
- description mismatch where amount may still align

Users must be able to review and resolve exceptions.

## 13. User Actions

Users must be able to:

- import or review bank statement transactions
- view candidate matches for a bank transaction
- view candidate bank transactions for a system event
- confirm an automatic match
- perform a manual match
- create a receipt from reconciliation when applicable
- split a bank transaction across multiple system events when applicable
- combine multiple system events into a single reconciliation outcome when applicable
- leave items unreconciled for later review
- view remaining open balances

## 14. Status and Lifecycle Needs

The product must be able to represent whether an item is:

- unreconciled
- partially reconciled
- fully reconciled
- exception/unresolved

For capital call related flows, the product must also preserve visibility into:

- notice amount
- amount received
- amount reconciled
- amount still outstanding
- amount overpaid, if any

## 15. Validation Rules

- Reconciliation must occur only within the same fund
- One fund may have multiple bank accounts, and transactions from those accounts are eligible only for that fund
- Single currency is assumed across the reconciliation process
- Required bank transaction fields are date, amount, and description
- Combined receipt matching is allowed only for multiple notices belonging to the same partner

## 16. Audit and Traceability Requirements

The system must preserve traceability for reconciliation activity so users can understand:

- what was matched
- who performed or confirmed the match
- whether the match was automatic or manual
- whether a receipt was created during reconciliation
- what unresolved balance remains after reconciliation

## 17. Reporting and Visibility Requirements

Users should be able to view:

- reconciled transactions
- unreconciled transactions
- partially reconciled transactions
- open exceptions
- outstanding balances on capital calls/receipts

## 18. Assumptions Captured

- Reconciliation is fund-scoped and cross-fund matching is not allowed
- All reconciliation is done in a single currency
- Partner account/reference fields may assist matching but are not mandatory inputs
- Receipt-without-capital-call adjustment scenarios are currently ignored

## 19. Open Questions

The following points still need confirmation before finalizing functional design:

- Whether combined matching outside capital calls should also be supported broadly across all event categories
- Whether date tolerance rules are needed for automatic matching
- Whether users need approval/review workflows for manual matches
- Whether bank statement imports arrive via file upload, API, or both
- Whether reconciliation must happen continuously or in periodic batches
