export const emotionList = [
    {
        emotionId: 1,
        emotionName: "식비"
    },
    {
        emotionId: 2,
        emotionName: "교통비"
    },
    {
        emotionId: 3,
        emotionName: "쇼핑비"
    },
    {
        emotionId: 4,
        emotionName: "취미"
    },
    {
        emotionId: 5,
        emotionName: "카페"
    },
]
export const incomeCategory = {
    emotionId: 0,
    emotionName: "수입"
}

export const getCategory = (emotionId) => {
    return emotionList.find(
        (item) => String(item.emotionId) === String(emotionId)
    ) || incomeCategory
}

export const categoryBg = {
    0: '#E4F5C8',
    1: '#FFF1C7',
    2: '#FFE6DA',
    3: '#DDF1FF',
    4: '#DFF5E8',
    5: '#FFE4EC'
}

export const categoryColors = {
    0: '#B5DC6E',
    1: '#FFD66B',
    2: '#FFAE8F',
    3: '#7CC4F5',
    4: '#6FD3A4',
    5: '#FF9DB5'
}
