import Verify from './verify'

// 根据路径在对象中查找指定的值
function getObjValue (o, path) {
  if (!Verify.isObject(o)) {
    return undefined
  }
  let newObj = o
  let i
  const p = path.split('.')
  const l = p.length
  for (i = 0; i < l; i++) {
    if (newObj !== undefined) {
      newObj = newObj[p[i]]
    } else {
      return undefined
    }
  }
  return newObj
}

// io操作
// eslint-disable-next-line sonarjs/cognitive-complexity
function io (request, component, callback) {
  let flag
  if (request.before && request.before() === false) {
    return
  }
  const params = {}
  Object.keys(request.data).forEach((key) => {
    const val = request.data[key]
    params[key] = Verify.isFunction(val) ? val() : val
  })

  const pms = request.fn(params)
  pms.then((res) => {
    // 处理映射关系
    if (request.mapper && request.mapper.length > 0) {
      request.mapper.forEach((arg) => {
        const m = arg.split(':')
        const d = res
        const data = m[1] === '*' ? d : getObjValue(d, m[1] || m[0])

        // accumulate表示是否累积
        if (!request.accumulate || (request.accumulate && !component[m[0]])) {
          // component.$set(component, m[0], data)
          component[m[0]] = data
        } else if (data) {
          component[m[0]] = component[m[0]].concat(data)
        }
      })
    }
    // 成功回调
    if (request.success) {
      request.success(res)
    }

    // 回调函数
    flag = true
    callback && callback(flag)
  }).catch((error) => {
    // 处理错误
    if (request.failure) {
      request.failure()
      flag = false
      callback && callback(flag, error)
    }
  })
}

function executeEachGroupData (component, $dataSource, gIndex, groupFinish) {
  const dsGroup = $dataSource.group[gIndex] // 指定的分组
  const gLength = dsGroup && dsGroup.length // 指定分组的长度
  // 分组中有数据
  if (gLength) {
    (function anonymous (groups, dsLength) {
      // 同一分组进行同步迭代
      groups.forEach((request) => {
        request.mapper && request.mapper.forEach((item) => {
          const m = item.split(':')
          $dataSource.binded[m[0]] = request
        })
        io(request, component, () => {
          // 计数器，同步迭代执行完后，执行下一组迭代
          if (dsLength - 1 === 0) {
            executeEachGroupData(component, $dataSource, gIndex + 1, groupFinish)
          }
        })
      })
    })(dsGroup, dsGroup.length)
  } else if (gIndex < $dataSource.group.length) {
    // 分组中无数据 && 当前索引小于分组组数
    executeEachGroupData(component, $dataSource, gIndex + 1, groupFinish)
  } else {
    groupFinish && groupFinish()
  }
}

export default {
  binding (component, $dataSource, callback) {
    if (!$dataSource.length) {
      return
    }
    $dataSource.component = component
    $dataSource.binded = {} // 存储request
    component.$ds = $dataSource

    // 数据源分组，同一分组，同步迭代，不同分组，按照order异步迭代
    $dataSource.group = []
    $dataSource.forEach((ds) => {
      const index = Verify.isInt(ds.order) ? ds.order : 1
      $dataSource.group[index] = $dataSource.group[index] || []
      $dataSource.group[index].push(ds)
    })

    // 执行
    executeEachGroupData(component, $dataSource, 0, callback)
  }
}
