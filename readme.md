# datasource
解决数据请求规范化相关问题

## 使用方法
### 单个请求

```js
import { remoteRequestForListA } from 'api'
import dataSource from '@/utils/dataSource'
export default{
  data: {
    return {
      listA: [],
    }
  },
  methods: {
    initDataSource(){
      dataSource.binding(this, [{
        mapper: ['listA:*'], // 双向绑定数据
        fn: remoteRequestForListA,
        data:{ // 接口参数（支持方法）
          'key1': 'value1', 
          'key2': 'function2'
        },
        before: ()=>{
          // 请求之前
        },
        success: (res)=>{
          // 请求成功后
        },
        failure: ()=>{
          // 请求失败后
        }
      }])
    }
  }
}
```

### 同步迭代请求

```js
import { remoteRequestForListA, remoteRequestForListB } from 'api'
import dataSource from '@/utils/dataSource'
export default{
  data: {
    return {
      listA: [],
      listB: []
    }
  },
  methods: {
    initDataSource(){
      dataSource.binding(this, [{
        mapper: ['listA:*'], // 双向绑定数据
        fn: remoteRequestForListA,
        data:{ // 接口参数（支持方法）
          'key1': 'value1', 
          'key2': 'function2'
        },
        before: ()=>{
          // 请求之前
        },
        success: (res)=>{
          // 请求成功后
        },
        failure: ()=>{
          // 请求失败后
        }
      },{
        mapper: ['listB:*'], // 双向绑定数据
        fn: remoteRequestForListB,
        data:{ // 接口参数（支持方法）
          'key1': 'value1', 
          'key2': 'function2'
        },
        before: ()=>{
          // 请求之前
        },
        success: (res)=>{
          // 请求成功后
        },
        failure: ()=>{
          // 请求失败后
        }
      }])
    }
  }
}


```

### 异步迭代请求
```js
import { remoteRequestForListA, remoteRequestForListB } from 'api'
import dataSource from '@/utils/dataSource'
export default{
  data: {
    return {
      listA: [],
      listB: []
    }
  },
  methods: {
    initDataSource(){
      dataSource.binding(this, [{
        mapper: ['listA:*'], // 双向绑定数据
        fn: remoteRequestForListA,
        order:1,
        data:{ // 接口参数（支持方法）
          'key1': 'value1', 
          'key2': 'function2'
        },
        before: ()=>{
          // 请求之前
        },
        success: (res)=>{
          // 请求成功后
        },
        failure: ()=>{
          // 请求失败后
        }
      },{
        mapper: ['listB:*'], // 双向绑定数据
        fn: remoteRequestForListB,
        order:2,
        data:{ // 接口参数（支持方法）
          'key1': 'value1', 
          'key2': 'function2'
        },
        before: ()=>{
          // 请求之前
        },
        success: (res)=>{
          // 请求成功后
        },
        failure: ()=>{
          // 请求失败后
        }
      }])
    }
  }
}
```