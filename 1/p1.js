import fs from 'fs'
import _ from 'lodash'

const inputArray = fs.readFileSync('./1/in.txt', 'utf-8').trim().split(/\r?\n/)

const idFrequencies = _.countBy(inputArray)

const sortedIds = _.sortBy(Object.keys(idFrequencies), (id) => idFrequencies[id])

const result = _.takeRight(sortedIds, 3).reduce((a, b) => a * b)

console.log(result)
