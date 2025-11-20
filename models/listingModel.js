const mongoose = require('mongoose');

const ListingSchema = new mongoose.Schema({
    id: String,
    NAME: String,
    host_id: String,                // instead of "host id"
    host_identity_verified: String,
    host_name: String,              // instead of "host name"
    neighbourhood_group: String,
    neighbourhood: String,
    lat: String,
    long: String,
    country: String,
    country_code: String,
    instant_bookable: String,
    cancellation_policy: String,
    room_type: String,
    construction_year: String,
    price: String,
    service_fee: String,
    minimum_nights: String,
    number_of_reviews: String,
    last_review: String,
    reviews_per_month: String,
    review_rate_number: String,
    calculated_host_listings_count: String,
    availability_365: String,
    house_rules: String,
    license: String,
    property_type: String,
    thumbnail: String,
    images: [String]
}, { collection: "listings" });


module.exports = mongoose.model("Listing", ListingSchema);
