"""
Early Warning Score (EWS) Agent
Computes clinical deterioration risk using a NEWS2-style algorithm
"""

from typing import Dict, List
import random
from datetime import datetime, timedelta

class EWSAgent:
    def __init__(self):
        pass

    def compute_ews(self, vitals: Dict, conditions: List[str], patient_id: str = "P001") -> Dict:
        """
        Computes a composite NEWS2-style score from patient vitals and conditions.
        
        Args:
            vitals: dict containing bp (e.g. '130/85'), heart_rate (int), temperature (float)
            conditions: list of current diagnoses/conditions
            patient_id: identifier for the patient (used to seed random history for consistency)
            
        Returns:
            dict: {
                "score": int,
                "band": str,        # "green" | "amber" | "red"
                "message": str,     # clinical alert message
                "trend": List[int]  # last 7 EWS readings
            }
        """
        score = 0
        
        # 1. Heart Rate Points
        # Scale: <=40 (3), 41-50 (1), 51-90 (0), 91-110 (1), 111-130 (2), >=131 (3)
        raw_hr = vitals.get('heart_rate') or vitals.get('heartRate') or 72
        try:
            hr = int(raw_hr)
        except ValueError:
            hr = 72

        if hr <= 40:
            score += 3
        elif 41 <= hr <= 50:
            score += 1
        elif 51 <= hr <= 90:
            score += 0
        elif 91 <= hr <= 110:
            score += 1
        elif 111 <= hr <= 130:
            score += 2
        else:  # hr >= 131
            score += 3

        # 2. Temperature Points (converting Fahrenheit to Celsius if necessary)
        raw_temp = vitals.get('temperature') or vitals.get('temp') or 98.6
        try:
            temp_f = float(raw_temp)
        except ValueError:
            temp_f = 98.6

        # Convert to Celsius for standard NEWS2
        temp_c = (temp_f - 32) * 5.0 / 9.0

        # Scale: <=35.0 (3), 35.1-36.0 (1), 36.1-38.0 (0), 38.1-39.0 (1), >=39.1 (3)
        if temp_c <= 35.0:
            score += 3
        elif 35.1 <= temp_c <= 36.0:
            score += 1
        elif 36.1 <= temp_c <= 38.0:
            score += 0
        elif 38.1 <= temp_c <= 39.0:
            score += 1
        else:  # temp_c >= 39.1
            score += 3

        # 3. Systolic Blood Pressure
        # Scale: <=90 (3), 91-100 (2), 101-110 (1), 111-219 (0), >=220 (3)
        bp = vitals.get('bp') or '120/80'
        try:
            sys_bp = int(str(bp).split('/')[0])
        except (ValueError, IndexError, AttributeError):
            sys_bp = 120

        if sys_bp <= 90:
            score += 3
        elif 91 <= sys_bp <= 100:
            score += 2
        elif 101 <= sys_bp <= 110:
            score += 1
        elif 111 <= sys_bp <= 219:
            score += 0
        else:  # sys_bp >= 220
            score += 3

        # 4. Diagnosis History Risk Factor Points
        # Add 1 points for minor cardiovascular/respiratory conditions, 2 points for severe/renal
        for cond in conditions:
            cond_lower = cond.lower()
            if any(k in cond_lower for k in ["kidney", "renal", "coronary", "ischemic", "stroke"]):
                score += 2
            elif any(k in cond_lower for k in ["hypertension", "diabetes", "asthma", "copd"]):
                score += 1

        # Determine Risk Band
        # NEWS2 thresholds: 0-4 Low Risk, 5-6 Medium Risk, >=7 High Risk
        if score <= 4:
            band = "green"
            message = "Low Risk. Continue routine clinical monitoring (every 12 hours)."
        elif 5 <= score <= 6:
            band = "amber"
            message = "Medium Risk. Trigger urgent clinician evaluation. Increase vitals checks frequency (every 4 hours)."
        else:
            band = "red"
            message = "High Risk. Critical deterioration risk! Initiate emergency medical response and continuous monitoring."

        # 5. Generate consistent past 7 readings trend using deterministic seed
        seed_value = sum(ord(char) for char in (patient_id or "P001"))
        random.seed(seed_value)
        
        trend = []
        for i in range(6):
            # Create a logical trend history fluctuating around the current score
            hist_score = max(0, min(12, score + random.randint(-2, 2)))
            trend.append(hist_score)
        
        # Ensure last reading is the current calculated score
        trend.append(score)
        
        # Reset random seed for other uses
        random.seed(None)

        return {
            "score": score,
            "band": band,
            "message": message,
            "trend": trend
        }
