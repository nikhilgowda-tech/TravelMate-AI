import csv
import os


# ============================================
# LOAD CSV DATA
# ============================================

def load_destinations():

    file_path = os.path.join(
        os.path.dirname(__file__),
        "data",
        "destinations.csv"
    )

    destinations = []

    try:

        with open(
            file_path,
            mode="r",
            encoding="utf-8"
        ) as file:

            reader = csv.DictReader(file)

            for row in reader:

                destinations.append(row)


    except FileNotFoundError:

        print("ERROR: destinations.csv not found")


    return destinations



# ============================================
# GENERATE AI TRAVEL PLAN
# ============================================

def generate_trip(destination, days, budget):


    destinations = load_destinations()


    destination = destination.strip().lower()


    selected = None


    # Find destination

    for place in destinations:


        csv_destination = place.get(
            "Destination",
            ""
        ).strip().lower()


        if csv_destination == destination:

            selected = place

            break



    # If destination unavailable

    if selected is None:


        return {

            "success": False,

            "message":
            "Destination not found in our India travel database."

        }



    # =====================================
    # BUDGET CALCULATION
    # =====================================


    hotel_budget = int(budget * 0.40)

    food_budget = int(budget * 0.25)

    transport_budget = int(budget * 0.20)

    activities_budget = int(budget * 0.10)


    misc_budget = (

        budget
        -
        hotel_budget
        -
        food_budget
        -
        transport_budget
        -
        activities_budget

    )



    # =====================================
    # PLACES
    # =====================================


    attractions = selected.get(
        "Attractions",
        ""
    ).split(";")



    attractions = [

        place.strip()

        for place in attractions

        if place.strip()

    ]



    # =====================================
    # FOOD
    # =====================================


    foods = selected.get(
        "Food",
        ""
    ).split(";")



    foods = [

        item.strip()

        for item in foods

        if item.strip()

    ]



    # =====================================
    # DAY WISE ITINERARY
    # =====================================


    itinerary = []



    for day in range(1, days + 1):


        if day == 1:


            plan = [

                "Arrival and hotel check-in",

                attractions[0]
                if attractions
                else "Explore city",

                "Try famous local food"

            ]


            title = "Arrival & Exploration"



        elif day == days:


            plan = [

                "Morning sightseeing",

                "Shopping",

                "Departure"

            ]


            title = "Departure Day"



        else:


            place_index = (day - 1) % len(attractions)


            plan = [

                attractions[place_index]
                if attractions
                else "Local sightseeing",

                "Enjoy local cuisine",

                "Evening relaxation"

            ]


            title = "Adventure Day"



        itinerary.append(

            {

                "day": day,

                "title": title,

                "activities": plan

            }

        )




    # =====================================
    # FINAL RESPONSE
    # MATCHES JAVASCRIPT
    # =====================================


    return {


        "success": True,


        "destination":

            selected.get(
                "Destination",
                ""
            ),



        "country":

            selected.get(
                "Country",
                "India"
            ),



        "days":

            days,



        "total_budget":

            budget,



        "best_time":

            selected.get(
                "Best_Time",
                ""
            ),



        "hotels": {


            "budget":

                selected.get(
                    "Budget_Hotel",
                    ""
                ),



            "mid":

                selected.get(
                    "Mid_Hotel",
                    ""
                ),



            "luxury":

                selected.get(
                    "Luxury_Hotel",
                    ""
                )

        },



        "food":

            foods,



        "attractions":

            attractions,



        "travel_tips":

            selected.get(
                "Travel_Tips",
                ""
            ),



        "budget_breakdown": {


            "Hotel":

                f"₹{hotel_budget}",



            "Food":

                f"₹{food_budget}",



            "Transport":

                f"₹{transport_budget}",



            "Activities":

                f"₹{activities_budget}",



            "Miscellaneous":

                f"₹{misc_budget}"

        },



        "itinerary":

            itinerary


    }