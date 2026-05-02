# JS Telephone Observer Pattern

A JavaScript implementation of the Observer Pattern using a Telephone class that manages phone numbers and notifies registered observers whenever a number is dialled.

## Overview

- `Telephone` stores phone numbers.
- Observers can be added via `addObserver()` to receive notifications when a number is dialled.
- When `dialdialPhoneNumber()` is called, all registered observers are notified with the dialled number.

## Usage

1. Import or run `telephone.js`.
2. Create a `Telephone` instance.
3. Register observer functions.
4. Call `dialPhoneNumber(number)` to notify observers.
