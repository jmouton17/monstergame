const typeChart = {
    normal: {
        fire: 1,
        water: 1,
        grass: 1,
    },
    fire: {
        fire: 1,
        water: 0.5,
        grass: 2,
    },
    water: {
        fire: 2,
        water: 1,
        grass: 0.5,
    },
    grass: {
        fire: 0.5,
        water: 2,
        grass: 1,
    },
};

export default typeChart;
