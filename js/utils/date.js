export function formatDate(date = new Date()) {

    return new Intl.DateTimeFormat("en-CA").format(date);

}

export function formatTime(date = new Date()) {

    return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    }).format(date);

}

export function getToday() {

    return formatDate(new Date());

}

export function isSunday(date = new Date()) {

    return date.getDay() === 0;

}