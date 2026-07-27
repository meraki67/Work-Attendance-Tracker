export function getCurrentCutoff(date = new Date()) {

    const year = date.getFullYear();

    const month = date.getMonth();

    const day = date.getDate();

    let startDate;

    let endDate;

    if (day >= 6 && day <= 20) {

        startDate = new Date(year, month, 6);

        endDate = new Date(year, month, 20);

    } else if (day >= 21) {

        startDate = new Date(year, month, 21);

        endDate = new Date(year, month + 1, 5);

    } else {

        startDate = new Date(year, month - 1, 21);

        endDate = new Date(year, month, 5);

    }

    return {

        startDate,

        endDate

    };

}

export function isDateInCurrentCutoff(recordDate) {

    const {

        startDate,

        endDate

    } = getCurrentCutoff();

    const date = new Date(recordDate);

    date.setHours(0, 0, 0, 0);

    return date >= startDate && date <= endDate;

}