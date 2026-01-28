export const buses = Array.from({ length: 45 }, (_, i) => ({
    id: i + 1,
    name: `Bus ${i + 1}`,
    route: i % 2 === 0 ? "Campus -> Motijheel -> Farmgate" : "Campus -> Mirpur -> Uttara",
    time: "08:00 AM",
    driver: "Driver Name",
    contact: "01700000000"
}));
