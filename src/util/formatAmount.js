export const formatAmount = (value) => {
    return `${Number(value || 0).toLocaleString('ko-KR')}원`
}
